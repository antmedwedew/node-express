import Users from "../models/User.js";

export const userMiddleware = async (req, res, next) => {
	if (!req.session.user) {
		return next();
	}

	req.user = await Users.findById(req.session.user._id);
	next();
}