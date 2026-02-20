import express from "express";
import rotasLivros from "./livroRoutes.js";
import rotasAutores from "./autorRoutes.js";

// For a default export, you can give it any name you want in the import statement without using the as keyword. The name you provide effectively becomes the local alias.

// import {routes as rotasLivros} from "./livroRoutes.js"; // -> this does NOT work!
/* import { routes as rotasLivros } from "./livroRoutes.js";
            ^^^^^^
SyntaxError: The requested module './livroRoutes.js' does not provide an export named 'routes' */

const routes = (app) => {
  app.route("/").get((req, res) => res.status(200).send("body"));

  app.use(express.json(), rotasLivros, rotasAutores);
};

export default routes;
