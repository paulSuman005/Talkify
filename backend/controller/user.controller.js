import emailValidator from 'email-validator';
import AppError from '../utils/error.js';
import User from '../model/user.schema.js';
import Chat from '../model/chat.schema.js';
import { generateOTP, generateOTPMessage, generateResetPasswordMessage } from '../utils/utils.helper.js';
import sendEmail from '../utils/sendEmail.js';
import cloudinary from 'cloudinary';
import fs from 'fs/promises';
import crypto from 'crypto';
import Message from '../model/message.schema.js';
import mongoose from 'mongoose';
import Notification from '../model/Notification.schema.js';

const cookieOptions = {
    maxAge: 7 * 24 * 60 * 60 * 1000,
    httpOnly: true,
    secure: true,
    sameSite: "none"
}


export const signup = async (req, res, next) => {
    const { name, password, email } = req.body;

    console.log(name, email, password);

    try {
        if (!name || !password || !email) {
            return next(new AppError('All fields are required!', 400));
        }

        const validEmail = emailValidator.validate(email);

        if (!validEmail) {
            return next(new AppError('Please provide a valid email!', 400));
        }

        const userExists = await User.findOne({ email, isVerified: true, isProfileComplete: true });
        if (userExists) return next(new AppError('Email already exists!', 400));

        const userAlreadyVerfied = await User.findOne({ email, isVerified: true });
        if (userAlreadyVerfied) {
            return next(new AppError('Email already verified!', 400));
        }

        const otp = generateOTP();

        const otpExpiry = new Date(Date.now() + 15 * 60 * 1000);

        console.log('OTP : ', otp);

        let user = await User.findOne({ email, isVerified: false });

        if (user) {
            user.name = name;
            user.password = password;
            user.emailVerificationOTP = otp;
            user.emailVerificationExpiry = otpExpiry;
        }
        else {
            user = await User.create({
                name,
                email,
                password,
                emailVerificationOTP: otp,
                emailVerificationExpiry: otpExpiry
            })
        }


        if (!user) return next(new AppError('User registration failed, please try again', 400));

        await user.save();
        user.password = undefined;

        const message = generateOTPMessage(name, otp);

        await sendEmail(user.email, message.subject, message.html);

        res.status(201).json({
            success: true,
            message: 'OTP is sent to your email',
            data: user
        })
    } catch (error) {
        next(new AppError(error.message, 400));
    }

}

export const verifyEmail = async (req, res, next) => {
    try {
        const { email, otp } = req.body;

        if (!email || !otp) {
            return next(new AppError('Email and OTP are required!', 400));
        }

        const user = await User.findOne({ email });

        if (!user) {
            return next(new AppError('User not found!', 404));
        }

        if (user.isVerified) {
            return next(new AppError('Email is already verified!', 400));
        }

        if (user.emailVerificationOTP !== otp) {
            return next(new AppError('Invalid OTP!', 400));
        }

        if (user.emailVerificationExpiry < new Date()) return next(new AppError('OTP has been expired!', 400));

        user.isVerified = true;
        user.emailVerificationOTP = undefined;
        user.emailVerificationExpiry = undefined;

        await user.save();

        return res.status(200).json({
            success: true,
            message: 'Email verified successfully. Please complete your profile.',
            data: user
        });
    } catch (error) {
        return next(new AppError(error.message, 500));
    }
}

export const resendOtp = async (req, res, next) => {

    try {
        const { email } = req.body;

        if (!email) {
            return next(new AppError("Email is not found, please re-signup", 404));
        }

        const otp = generateOTP();
        const otpExpiry = new Date(Date.now() + 15 * 60 * 1000);

        const user = await User.findOne({ email, isVerified: false });

        if (!user) {
            return next(new AppError("user not Exists, please try again to signup", 404));
        }

        console.log("otp : ", otp);

        user.emailVerificationOTP = otp;
        user.emailVerificationExpiry = otpExpiry;

        await user.save();

        // const message = generateOTPMessage(name, otp);

        // await sendEmail(user.email, message.subject, message.html);

        res.status(201).json({
            success: true,
            message: "otp is send to your email"
        })
    } catch (err) {
        res.status(400).json({
            success: false,
            message: err.message
        })
    }
}

export const completeProfile = async (req, res, next) => {

    const { username, email, bio } = req.body;

    if (!username) {
        return next(new AppError('username is required!', 400));
    }

    const user = await User.findOne({ email });

    if (!user.isVerified) {
        return next(new AppError("Your Email is not verified"), 404);
    }

    if (user.isProfileComplete) {
        return next(new AppError("Your Profile is already completed", 404));
    }

    if (!user) return next(new AppError('user is not found!', 404));

    const existsUsername = await User.findOne({ username, _id: { $ne: user._id } });

    if (existsUsername) return next(new AppError('username is already taken', 400));


    user.username = username;

    if (bio) {
        user.bio = bio;
    }

    try {
        // upload file
        if (req.file) {
            try {
                const result = await cloudinary.v2.uploader.upload(req.file.path, {
                    folder: 'talkify',
                    width: 250,
                    height: 250,
                    gravity: 'faces',
                    crop: 'fill'
                });

                if (result) {
                    user.avatar.public_id = result.public_id;
                    user.avatar.secure_url = result.secure_url;

                    // delete file from local
                    fs.rm(`uploads/${req.file.filename}`);
                }
            } catch (e) {
                return next(new AppError(e || 'File not uploaded, please try again!', 500));
            }
        }

        if (!req.file) {
            user.avatar.public_id = username;
            user.avatar.secure_url = 'https://res.cloudinary.com/dw4adsvox/image/upload/v1743951836/user-profile-icon-vector-avatar-600nw-2247726673_wuivaw.jpg'
        }

        user.isProfileComplete = true;

        await user.save();
        user.password = undefined;

        const token = await user.generateJWTToken();

        res.cookie('token', token, cookieOptions);


        res.status(201).json({
            success: true,
            message: 'Profile updated successfully!',
            data: user
        })
    } catch (e) {
        user.isProfileComplete = false;
        user.username = undefined;

        await user.save();

        return next(new AppError('Failed to complete profile, please try again', 400));
    }
}

export const login = async (req, res, next) => {
    const { email, password } = req.body;

    try {
        if (!email || !password) return next(new AppError('every field is required!', 400));

        const user = await User.findOne({ email }).select('+password');

        if (!user) return next(new AppError('user not found!', 400));

        const checkPassword = await user.comparePassword(password);

        if (!checkPassword) return next(new AppError('wrong password', 400));

        const token = await user.generateJWTToken();

        console.log("token is : - ", token);

        res.cookie('token', token, cookieOptions);

        user.password = undefined;

        res.status(200).json({
            success: true,
            message: 'login successful',
            data: user
        })
    } catch (err) {
        return next(new AppError(err || 'Failed to login, please try again', 400));
    }

}

export const getuser = async (req, res, next) => {
    const userId = req.user.id;

    if (!userId) return next(new AppError('User id is not found, please login again', 400))

    try {
        const user = await User.findById(userId);

        if (!user) return next(new AppError('user is not found', 400));

        res.status(201).json({
            success: true,
            message: 'getting user data successfully',
            data: user
        })
    } catch (err) {
        return next(new AppError(err || 'Failed to get user details'))
    }
}

export const logout = (req, res, next) => {
    try {
        res.cookie('token', null, {
            maxAge: 0,
            secure: true,
            httpOnly: true
        });

        res.status(200).json({
            success: true,
            message: 'logout successfully'
        })
    } catch (err) {
        next(new AppError(err || 'Failed to logout, please try again', 400));
    }
}

export const forgetPassword = async (req, res, next) => {
    const { email } = req.body;

    if (!email) return next(new AppError('Email is not registered', 400));

    const user = await User.findOne({ email });

    if (!user) return next(new AppError('User is not found', 400));

    try {

        const resetToken = await user.generatePasswordResetToken();

        await user.save();

        const resetPasswordUrl = `${process.env.FRONTEND_URL}/reset-password/${resetToken}`;

        console.log(resetPasswordUrl);

        const resetPasswordMessage = generateResetPasswordMessage(user.name, resetPasswordUrl);

        // await sendEmail(email, resetPasswordMessage.subject, resetPasswordMessage.html);

        return res.status(200).json({
            success: true,
            message: 'Reset password link is sent to your email'
        })
    } catch (err) {

        user.forgetPasswordExpiry = undefined;
        user.forgetPasswordToken = undefined;

        await user.save();

        return next(new AppError(e || 'failed to sent reset password link, please try again', 400));
    }

}

export const resetPassword = async (req, res, next) => {
    const { resetToken } = req.params;

    const { password } = req.body;

    if (!password) return next('Password is required', 400)

    const forgotPasswordToken = await crypto.create('sha256').update(resetToken).digest('hex');

    try {
        const user = await User.findOne({ forgotPasswordToken });

        if (!user) return next(new AppError('Token is invalid!'));

        if (user.forgetPasswordExpiry < Date.now()) {
            return next(new AppError('Forget Token has Expired, try again', 400));
        }

        user.password = password;

        user.forgetPasswordExpiry = undefined;
        user.forgetPasswordToken = undefined;

        await user.save();

        console.log('reset password successful');

        res.status(200).json({
            success: false,
            message: 'Reset password successful'
        })
    } catch (e) {
        return next(new AppError(e || 'Failed to reset password, please try again'));
    }
}

export const changePassword = async (req, res, next) => {
    const { oldPassword, newPassword } = req.body;
    const { id } = req.user;

    if (!oldPassword || !newPassword) return next(new AppError('every field is required', 400));

    try {
        const user = await User.findOne({ id });

        if (!user) return next('user not found', 400);

        const validPassword = await user.comparePassword(oldPassword);

        if (!validPassword) return next(new AppError('Wrong Password, fill the valid password', 400));

        user.password = newPassword;

        await user.save();

        user.password = undefined;

        return res.status(200).json({
            success: false,
            message: 'changing password successful'
        })
    } catch (err) {
        return next(new AppError(err || 'Failed to change the password, please try again', 400));
    }
}

export const updateProfile = async (req, res, next) => {
    const { name, bio } = req.body;

    const userId = req.user.id;

    try {
        const user = await User.findById(userId);

        if (!user) return next(new AppError('user is not found', 404));

        if (name) user.name = name;

        if (bio) user.bio = bio;

        if (req.file) {
            try {
                const result = await cloudinary.v2.uploader.upload(req.file.path, {
                    folder: 'talkify',
                    width: 250,
                    height: 250,
                    gravity: 'faces',
                    crop: 'fill'
                });

                if (result) {
                    user.avatar.public_id = result.public_id;
                    user.avatar.secure_url = result.secure_url;

                    // delete file from local
                    fs.rm(`uploads/${req.file.filename}`);
                }
            } catch (e) {
                return next(new AppError(e || 'File not uploaded, please try again!', 500));
            }
        }

        await user.save();

        res.status(200).json({
            success: true,
            data: user,
            message: 'update profile successful'
        })
    } catch (e) {
        return next(new AppError('Failed to update profile, please try again', 400));
    }
}

export const removeProfilePic = async (req, res, next) => {
    const { id } = req.user;

    if (!id) return next(new AppError('please login again', 400));

    try {
        const user = await User.findById(id);

        if (!user) return next(new AppError('user is not found!', 400));

        user.avatar.public_id = username;
        user.avatar.secure_url = 'https://res.cloudinary.com/dw4adsvox/image/upload/v1743951836/user-profile-icon-vector-avatar-600nw-2247726673_wuivaw.jpg'

        await user.save();

        res.status(201).json({
            success: true,
            message: "Remove profile picture successful"
        })
    } catch (err) {
        return next(new AppError('Failed to remove profile picture, please try again', 400));
    }
}

export const searchUsers = async (req, res, next) => {
    const { query } = req.query;

    if (!query) {
        return next(new AppError("Search query is required", 400));
    }

    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(query);
    const { id } = req.user;

    try {
        const users = await User.find(
            isEmail
                ? { email: new RegExp(`^${query}$`, 'i') }
                : { username: { $regex: query, $options: 'i' } }
        )
            .find({ _id: { $ne: id } })
            .select('username email avatar.secure_url name');

        res.status(200).json({
            success: true,
            data: users,
        });
    } catch (err) {
        return next(new AppError("Failed to search users", 500));
    }
};

export const addFriend = async (req, res, next) => {
    try {
        const userId = req.user.id;
        const { id: friendId } = req.body;
        console.log(friendId);

        if (!friendId) {
            return next(new AppError("Friend Id is required ", 404));
        }

        if (userId === friendId) {
            return next(new AppError("You can't add yourself", 400));
        }

        const user = await User.findById(userId);
        const friend = await User.findById(friendId);
        const friendData = {
            name: friend.name,
            email: friend.email,
            avatar: friend.avatar,
            bio: friend.bio,
            _id: friend._id
        }

        if (!friend) {
            return next(new AppError("friend is not exists", 400));
        }

        if (user.contacts.includes(friendId)) {
            return next(new AppError("Already in contacts", 400));
        }

        user.requestedFriend.push(friendId);
        await user.save();

        const newNotification = new Notification({
            sender: userId,
            receiver: friendId,
            type: 'FRIEND_REQUEST',
            message: `${user.name} send to you friend request`,
        });
        await newNotification.save();

        // const exists = friend.contacts.some(c => c === friend._id);
        // if(!exists){
        //     friend.contacts.push(userId);
        //     await friend.save();
        // }

        console.log(friend);

        res.status(200).json({
            success: true,
            message: `Your friend request is sent to ${friend.name}`,
            data: friendData
        })
    } catch (error) {
        next(new AppError(error.message));
    }

}

export const getContacts = async (req, res, next) => {
    try {
        const userId = new mongoose.Types.ObjectId(req.user.id);

        const user = await User.findById(userId).populate({
            path: "contacts",
            select: "name email avatar bio _id lastSeen username",
        });

        if (!user) return next(new AppError("User not found", 404));
        const contacts = user.contacts;

        const chats = await Chat.find({
            members: userId,
            isGroupChat: false
        })
            .select("_id members lastMessage")
            .lean();

        const contactToChatMap = {};
        const chatIds = [];

        chats.forEach((chat) => {
            if (chat.members.length !== 2) return;

            const otherMember = chat.members.find(
                (id) => id.toString() !== userId.toString()
            );

            if (!otherMember) return;

            contactToChatMap[otherMember.toString()] = {
                chatId: chat._id,
                lastMessage: chat.lastMessage || null,
            };

            chatIds.push(new mongoose.Types.ObjectId(chat._id));
        });

        const unreadResults = await Message.aggregate([
            {
                $match: {
                    chat: { $in: chatIds },
                    sender: { $ne: userId },
                    seenBy: { $not: { $elemMatch: { $eq: userId } } },
                },
            },
            {
                $group: {
                    _id: "$chat",
                    count: { $sum: 1 },
                },
            },
        ]);

        const unreadCountByChat = {};
        unreadResults.forEach((result) => {
            unreadCountByChat[result._id.toString()] = result.count;
        });

        const enrichedContacts = contacts.map((contact) => {
            const contactId = contact._id.toString();
            const chatMeta = contactToChatMap[contactId];
            const chatId = chatMeta?.chatId || null;

            return {
                ...contact.toObject(),
                chatId,
                unreadCount: chatId ? unreadCountByChat[chatId.toString()] || 0 : 0,
                lastMessage: chatMeta?.lastMessage || null,
            };
        });

        return res.status(200).json({
            success: true,
            data: enrichedContacts,
        });
    } catch (error) {
        console.error("getContacts error:", error.message, error.stack);
        next(new AppError("Failed to get contacts", 500));
    }
};

export const getChats = async (req, res, next) => {
    const userId = new mongoose.Types.ObjectId(req.user?.id);

    console.log("user Id : ", userId);

    // const chats = await Chat.find({ members: userId }).select("_id members lastMessage groupAvatar isGroupChat")
    //     .populate({
    //         path: "members",
    //         select: "name username avatar",
    //         match: { _id: { $ne: userId } }
    //     });

    // const chatIds = [];

    // chats.forEach((chat) => {
    //     chatIds.push(new mongoose.Types.ObjectId(chat._id));
    // });

    // console.log("chat ids : ", chatIds);

    // const unreadResults = await Message.aggregate([
    //     {
    //         $match: {
    //             chat: { $in: chatIds },
    //             sender: { $ne: userId },
    //             seenBy: { $not: { $elemMatch: { $eq: userId } } },
    //         },
    //     },
    //     {
    //         $group: {
    //             _id: "$chat",
    //             count: { $sum: 1 },
    //         },
    //     },
    // ]);

    const chats = await Chat.aggregate([
        {
            $match: { members: userId }
        },

        // populate members (except current user)
        {
            $lookup: {
                from: "users",
                let: { memberIds: "$members" },
                pipeline: [
                    { $match: { $expr: { $in: ["$_id", "$$memberIds"] } } },
                    { $match: { _id: { $ne: userId } } },
                    { $project: { name: 1, username: 1, avatar: 1 } }
                ],
                as: "members"
            }
        },

        // unread count
        {
            $lookup: {
                from: "messages",
                let: { chatId: "$_id" },
                pipeline: [
                    {
                        $match: {
                            $expr: { $eq: ["$chat", "$$chatId"] },
                            sender: { $ne: userId },
                            seenBy: { $not: { $elemMatch: { $eq: userId } } }
                        }
                    },
                    { $count: "count" }
                ],
                as: "unread"
            }
        },

        // flatten unread count to number
        {
            $addFields: {
                unreadCount: { $ifNull: [{ $arrayElemAt: ["$unread.count", 0] }, 0] }
            }
        },

        {
            $addFields: {
                sortTime: {
                    $ifNull: ["$lastMessage.createdAt", "$createdAt"]
                }
            }
        },
        {
            $sort: { sortTime: -1 }
        },

        {
            $project: {
                unread: 0,
                sortTime: 0
            }
        }
    ]);


    res.status(200).json({
        success: true,
        data: chats,
    })
}

export const createGroup = async (req, res, next) => {
    const { groupName, bio } = req.body;
    const members = JSON.parse(req.body.members);

    if (!members || !groupName) {
        return next(new AppError("members and group name is required!", 400));
    }

    const membersObjectIds = members.map(
        id => new mongoose.Types.ObjectId(id)
    );

    const userId = req.user?.id;

    const mongoUserId = new mongoose.Types.ObjectId(userId);

    try {
        const newGroup = await Chat.create({
            members: [...membersObjectIds, mongoUserId],
            createdBy: mongoUserId,
            groupAdmins: [mongoUserId],
            isGroupChat: true,
        })

        if (req.file) {
            const result = await cloudinary.v2.uploader.upload(req.file.path, {
                folder: 'talkify',
                width: 250,
                height: 250,
                gravity: 'faces',
                crop: 'fill'
            });

            newGroup.groupAvatar.public_id = result.public_id;
            newGroup.groupAvatar.secure_url = result.secure_url;
        }

        newGroup.group.name = groupName;
        if (bio) newGroup.group.bio = bio;

        await newGroup.save();

        return res.status(201).json({
            success: true,
            message: "Group created successfully!",
            data: newGroup
        })
    } catch (err) {
        return next(new AppError(err.message, 500));
    }
}

export const makeAdmin = async (req, res, next) => {
    const { memberId, chatId } = req.body;

    if (!memberId || !chatId) {
        return next(new AppError("member id and chatId are required", 400));
    }

    const userId = req.user?.id;

    try {
        const chatDetails = await Chat.findById(chatId);

        if (!chatDetails || !chatDetails.isGroupChat) {
            return next(new AppError("chat not found!", 404));
        }

        if (chatDetails.groupAdmins.includes(userId)) {
            chatDetails.groupAdmins.push(memberId);
            await chatDetails.save();
        }
        res.status(200).json({
            success: true,
            message: "admin assign successfully!",
            chatDetails: chatDetails
        })
    } catch (err) {
        return next(new AppError(err.message, 500));
    }
}

export const removeAdmin = async (req, res, next) => {
    const { memberId, chatId } = req.body;

    if (!memberId || !chatId) {
        return next(new AppError("member id and chat id are required!", 400));
    }

    const userId = req.user?.id;

    try {
        const chatDetails = await Chat.findById(chatId);

        if (!chatDetails || !chatDetails.isGroupChat) {
            return next(new AppError("Group not found!", 404));
        }

        if (!chatDetails.groupAdmins.includes(userId)) {
            return next(new AppError("You are not an Admin", 400));
        }

        if (!chatDetails.createdBy.toString() === memberId) {
            return next(new AppError("You can't remove the group creator from admin!", 400));
        }
    } catch (err) {
        return next(new AppError(err.message, 500));
    }
}

