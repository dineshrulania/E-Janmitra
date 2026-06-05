// src/api/auth.js

export const signup = async (userData) => {
    console.log("Fake signup:", userData)
    return {
        data: {
            user: { name: userData.name, email: userData.email },
            token: "dummy-token"
        }
    }
};

export const signin = async (userData) => {
    console.log("Fake signin:", userData)
    return {
        data: {
            user: { email: userData.email },
            token: "dummy-token"
        }
    }
};