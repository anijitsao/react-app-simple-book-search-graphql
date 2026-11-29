// local dependencies
import { booksTypeDefs } from "./book.typedef.js";
import { helloTypeDefs } from "./hello.typedef.js";
import { authorsTypeDefs } from "./author.typedef.js";
import { authTypeDefs } from "./auth.typedef.js";

// merging all the type definitions in an array
const typeDefs = [booksTypeDefs, helloTypeDefs, authorsTypeDefs, authTypeDefs];

export { typeDefs };
