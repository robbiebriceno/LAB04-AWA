let movies = [];

exports.list = (req, res) => {
    res.render("movieForm", { movies });
};

exports.save = (req, res) => {
    const { title, director, year, genre, rating } = req.body;
    movies.push({ title, director, year, genre, rating });
    res.redirect("/movies");
};