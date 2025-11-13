// TODO: Setup express, middleware, route disini

import express from "express";

export const app = express();
app.use(express.json());

export const port = 3000;
