import {Router} from 'express';

const homeRouter = Router();

homeRouter.get('/', (req, res) => {
	res.render('index', {
		title: 'Главная',
		isHome: true
	})
})

export default homeRouter;