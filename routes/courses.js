import {Router} from 'express';
import Courses from "../models/Course.js";
import {authMiddleware as isAuth} from "../middlewares/authMiddlevare.js";

const coursesRouter = Router();

coursesRouter.get('/',  async (req, res) => {
	const courses = await Courses.find().lean();

	res.render('courses', {
		title: 'Курсы',
		isCourses: true,
		courses
	})
})

coursesRouter.get('/:id/edit', isAuth, async (req, res) => {
	if (!req.query.allow) {
		return res.redirect('/');
	}

	const course = await Courses.findById(req.params.id).lean();

	res.render('course-edit', {
		title: `Редактирование ${course.title}`,
		course
	})
})

coursesRouter.get('/:id',  async (req, res) => {
	const course = await Courses.findById(req.params.id).lean();

	res.render('course', {
		title: `Курс ${course.title}`,
    isCourse: true,
    course
	});
})

coursesRouter.post('/edit', isAuth, async (req, res) => {
	await Courses.findByIdAndUpdate(req.body.id, req.body).lean();
	res.redirect('/courses');
})

coursesRouter.post('/remove', isAuth, async (req, res) => {
	try {
		await Courses.deleteOne({
			id: req.body.id
		})
		res.redirect('/courses');
	} catch (err) {
		console.log(err)
	}
})

export default coursesRouter;