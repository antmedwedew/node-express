import {Router} from 'express';
import Courses from "../models/Course.js";
import {authMiddleware as isAuth} from "../middlewares/authMiddlevare.js";

const addRouter = Router();

addRouter.get('/', isAuth, (req, res) => {
	res.render('add', {
		title: 'Добавить курс',
		isAdd: true
	})
})

addRouter.post('/', isAuth, async (req, res) => {
	const newCourse = new Courses({
		title: req.body.title,
    price: req.body.price,
    img: req.body.img,
		userId: req.user
	});

	try {
		await newCourse.save();
		res.redirect('/courses');
	} catch (err) {
		console.log(err)
	}
})

export default addRouter;