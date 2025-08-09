import {Router} from 'express';
import Users from "../models/User.js";

const authRouter = Router();

authRouter.get('/login', async (req, res) => {
	res.render('auth/login', {
		title: 'Авторизация',
		isLogin: true
	})
})

authRouter.get('/logout', async (req, res) => {
	req.session.destroy(() => {
		res.redirect('/auth/login');
	})
})

authRouter.post('/login', async (req, res) => {
	try {
	  const {email, password} = req.body;
		const candidate = await Users.findOne({email});

		if (candidate) {
			const isSame = password === candidate.password;

			if (isSame) {
				req.session.user = candidate
				req.session.isAuthenticated = true;
				req.session.save((err) => {
					if (err) {
						throw err
					} else {
						res.redirect('/');
					}
				})
			} else {
				res.redirect('/auth/login#login');
			}
		} else {
			res.redirect('/auth/login#login');
		}
	} catch (err) {
		console.log(err)
	}
})

authRouter.post('/register',async (req, res) => {
	try {
		const {name, email, password} = req.body;
		const candidate = await Users.findOne({email});

		if (candidate) {
			res.redirect('/auth/login#register');
		} else {
			const user = new Users({
				email, name, password, cart: {items: []}
			})
			await user.save();
			res.redirect('/auth/login#login');
		}
	} catch (err) {
		console.log(err)
	}
})

export default authRouter;