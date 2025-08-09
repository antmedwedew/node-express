import express from 'express';
import session from 'express-session';
import { default as connectMongoDBSession} from 'connect-mongodb-session';
import {create} from 'express-handlebars';
import homeRouter from "./routes/home.js";
import mongoose from "mongoose";
import coursesRouter from "./routes/courses.js";
import addRouter from "./routes/add.js";
import cartRouter from "./routes/cart.js";
import ordersRouter from "./routes/orders.js";
import path from "path";
import authRouter from "./routes/auth.js";
import {variablesMiddleware} from "./middlewares/variablesMiddlevare.js";
import {userMiddleware} from "./middlewares/userMiddleware.js";

// TODO на время, для примера, по-хорошему нужно это скрывать
const password = 'N1hfNJOVvjZWQepW';
const url = `mongodb+srv://webmed33:${password}@cluster0.hugagub.mongodb.net/coursesApp`;

// call function for session
const MongoDBStore = connectMongoDBSession(session);

const __dirname = import.meta.dirname;

// create app
const app = express();

// register and settings handlebars
const hbs = create({
	defaultLayout: 'main',
	extname: 'hbs',
	runtimeOptions: {
		allowProtoPropertiesByDefault: true,
		allowProtoMethodsByDefault: true,
	}
})

// settings store from connect-mongodb-session
const store = new MongoDBStore({
  collection: 'sessions',
  uri: `mongodb+srv://webmed33:${password}@cluster0.hugagub.mongodb.net/coursesApp`,
});

app.engine('hbs', hbs.engine);
app.set('view engine', 'hbs');
app.set('views', 'views');

// public static
app.use(express.static(path.join(__dirname, 'public')));
// encoded urls for requests
app.use(express.urlencoded({extended: true}));
// session middlewares
app.use(session({
	secret: 'some secret key',
	resave: false,
	saveUninitialized: false,
	store
}));
app.use(variablesMiddleware);
app.use(userMiddleware);

// register routes
app.use('/', homeRouter);
app.use('/courses', coursesRouter);
app.use('/add', addRouter);
app.use('/cart', cartRouter);
app.use('/orders', ordersRouter);
app.use('/auth', authRouter);

// running server
const PORT = process.env.PORT || 3000;

// connect mongoDB
async function start() {
	try {
		await mongoose.connect(url, {});

		app.listen(PORT, () => {
			console.log(`Serving is running on port ${PORT}`);
		})
	} catch (err) {
		console.log(err)
	}
}

start().catch(console.dir)