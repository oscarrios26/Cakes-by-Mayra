import axios from "axios";

// const api = axios.create({
// 	baseURL:
// 		process.env.NODE_ENV === "production"
// 			? "https://cakes-by-mayra-74bc11bbbc35.herokuapp.com/api"
// 			: "http://localhost:3000/api",
// });
const api = axios.create({
	baseURL: "https://cakes-by-mayra-74bc11bbbc35.herokuapp.com/api",
});

export default api;
