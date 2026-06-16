import app from "./app";

app.listen(process.env.PORT || 3050, () => console.log(`Server is running on port ${process.env.PORT || 3050}`));