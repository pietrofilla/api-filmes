import prisma from "../database.js";

export const createMovie = async (req, res) => {
  const { title, genre, year, rating } = req.body;

  if (!title || !genre || !year || !rating) {
    return res.status(400).json({ error: "Campos obrigatórios" });
  }

  const movie = await prisma.movie.create({
    data: {
      title,
      genre,
      year: Number(year),
      rating: Number(rating)
    }
  });

  return res.status(201).json(movie);
};

export const getMovies = async (req, res) => {
  try {
    const { genre, title, page = 1, limit = 100, sort = "id" } = req.query;

    const movies = await prisma.movie.findMany({
      where: {
        genre: genre ? genre : undefined,
        title: title
          ? {
              contains: title
            }
          : undefined
      },
      orderBy: {
        [sort]: "asc"
      },
      skip: (Number(page) - 1) * Number(limit),
      take: Number(limit)
    });

    return res.status(200).json(movies);
  } catch (error) {
    console.log(error); // 👈 importante pra debug
    return res.status(500).json({ error: "Erro ao buscar filmes" });
  }
};

export const updateMovie = async (req, res) => {
  const { id } = req.params;
  const { title, genre, year, rating } = req.body;

  try {
    const movie = await prisma.movie.update({
      where: { id: Number(id) },
      data: {
        title,
        genre,
        year: Number(year),
        rating: Number(rating)
      }
    });

    return res.status(200).json(movie);
  } catch {
    return res.status(404).json({ error: "Filme não encontrado" });
  }
};

export const deleteMovie = async (req, res) => {
  const { id } = req.params;

  try {
    await prisma.movie.delete({
      where: { id: Number(id) }
    });

    return res.status(204).send();
  } catch {
    return res.status(404).json({ error: "Filme não encontrado" });
  }
};