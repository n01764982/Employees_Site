// check the role of the user and verify if they're allowed to perform operation
export const authorize = (...roles) => (req, res, next) => {

    // if the current user's role if included in the list allowed
    if (!roles.includes(req.user.role)){
        return res.status(403).json({
            message: "Access Denied"
        })
    }

    //otherwise, go ahead with next function or middleware
    next()
}