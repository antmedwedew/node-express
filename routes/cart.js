import {Router} from 'express';
import Courses from "../models/Course.js";
import {authMiddleware as isAuth} from "../middlewares/authMiddlevare.js";

const cartRouter = Router();

const getCartItems = (cart) => {
	return cart.items.map((item) => ({
		id: item.courseId.id,
    ...item.courseId._doc,
    count: item.count
  }))
}

const calcPrice = (courses) => {
	return courses.reduce((total, course) => total + course.price * course.count, 0)
}

cartRouter.get('/', isAuth, async (req, res) => {
	const user = await req.user.populate('cart.items.courseId');
	const courses = getCartItems(user.cart);

	res.render('cart', {
		title: 'Корзина',
		isCart: true,
		courses,
		price: calcPrice(courses)
	});
})

cartRouter.post('/add', isAuth, async (req, res) => {
	const course = await Courses.findById(req.body.id);

	await req.user.addToCart(course)
	res.redirect('/cart');
})

cartRouter.delete('/remove/:id', isAuth, async (req, res) => {
	await req.user.removeFromCart(req.params.id);
	const user = await req.user.populate('cart.items.courseId');
	const courses = getCartItems(user.cart);

	res.status(200).json({
		courses,
		price: calcPrice(courses)
	})
})

export default cartRouter;