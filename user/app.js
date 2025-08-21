import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cookieParser from "cookie-parser";
import { connectDB } from "./db/db.js";
import userRoute from './routes/user.route.js';
import { connect } from "./service/rabbit.js";

connectDB();
connect();

export const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());


app.use('/',userRoute)
