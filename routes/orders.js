import {Router} from 'express';
import Orders from '../models/Order.js'
import {authMiddleware as isAuth} from "../middlewares/authMiddlevare.js";

const ordersRouter = Router();

ordersRouter.get('/', isAuth, async (req, res) => {
	try {
		const orders = await Orders.find({
			'user.userId': req.user._id
		}).populate('user.userId');

		res.render('orders', {
			title: 'Заказы',
			isOrders: true,
			orders: orders.map((order) => ({
				...order._doc,
				price: order.courses.reduce((total, course) => {
					return total + course.count * course.course.price
				}, 0)
			}))
		})
	} catch (err) {
		console.log(err)
	}
})

ordersRouter.post('/', isAuth, async (req, res) => {
	try {
		const user = await req.user.populate('cart.items.courseId');

		const courses = user.cart.items.map((item) => ({
			count: item.count,
			course: {...item.courseId._doc}
		}))

		const order = new Orders({
			user: {
				userId: req.user,
				name: req.user.name
			},
			courses
		})

		await order.save();
		await req.user.clearCart();

		res.redirect('/orders')
	} catch (err) {
		console.log(err)
	}
})

export default ordersRouter;