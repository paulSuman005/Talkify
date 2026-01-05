import Chat from '../model/chat.schema.js'

export const accessChat = async (req, res, next) => {
  try {
    const { friendId } = req.body;
    const currentUserId = req.user.id;

    if (!friendId) {
      return res.status(400).json({ message: "UserId is required" });
    }

    let chat = await Chat.findOne({
      isGroupChat: false,
      members: { $all: [currentUserId, friendId] },
    }).populate("members", "username profilePic")
      .populate("lastMessage");
    
    if(chat && chat.groupAvatar !== null){
      chat.groupAvatar = null;
      if(chat.chatName == 'sender'){
        chat.chatName = 'oneToOne';
      }
      chat.save();
    }

    if (chat) {
      return res.status(200).json(chat);
    }

    const newChatData = {
      chatName: "OneToOne",
      isGroupChat: false,
      groupAvatar: null,
      members: [currentUserId, friendId],
    };

    const createdChat = await Chat.create(newChatData);

    const fullChat = await Chat.findById(createdChat._id)
      .populate("members", "username profilePic");

    res.status(201).json(fullChat);

  } catch (error) {
    next(error);
  }
};

export const accessGroupChat = async (req, res, next) => {
  try {
    const { chatName, members, groupAdmins, groupAvatar } = req.body;
    const currentUserId = req.user.id;

    if (!chatName || !members) {
      return res.status(400).json({ message: "chatName and members are required" });
    }

    if (!members.includes(currentUserId)) members.push(currentUserId);
    if (!groupAdmins || groupAdmins.length === 0) groupAdmins = [currentUserId];

    const newGroupChat = await Chat.create({
      chatName,
      members,
      isGroupChat: true,
      groupAdmins,
      groupAvatar,
    });

    const fullGroupChat = await Chat.findById(newGroupChat._id)
      .populate("members", "username profilePic")
      .populate("groupAdmins", "username profilePic");

    res.status(201).json(fullGroupChat);
  } catch (error) {
    next(error);
  }
};

