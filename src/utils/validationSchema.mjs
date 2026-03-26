export const createUserValidationSchema = {
    username: {
        isLength: {
            options: {
                min: 3,
                max: 10,
            },
            errorMessage: "must be atleast 3-10"
        },
        notEmpty: {
            errorMessage: "username is required"
        },
        isString: {
            errorMessage: "username must be string"
        },
    },
    displayName: {
        notEmpty: true
    }
}