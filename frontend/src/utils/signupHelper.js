export const getSignupStatus = () => {
    try {
        const signupData = JSON.parse(localStorage.getItem('signupData')) || {};

        const {
            email = null,
            name = null,
            isEmailVerified = false,
            isProfileCompleted = false,
            isLoggedIn = false,
        } = signupData;

        return {
            email,
            name,
            isEmailVerified,
            isProfileCompleted,
            isLoggedIn,
        };
    } catch (error) {
        console.error("Error getting signup status from localStorage:", error);
        localStorage.removeItem('signupData');
        window.location.href = "/signup";
    }
};


export const setSignupStatus = (key, value) => {
    try {
        const existingData = JSON.parse(localStorage.getItem('signupData')) || {};

        const updatedData = {
            ...existingData,
            [key]: value
        };

        localStorage.setItem('signupData', JSON.stringify(updatedData));
    } catch (error) {
        console.error("Error setting signup data in localStorage:", error);
    }
}

