
// This repository hides the storage implementation.
// When switching to Prisma, only this file changes.
// Services and controllers will keep using the same methods.

const posts = new Map([
  [1, { id: 1, title: 'First post', body: 'Repository boundaries protect change.', authorId: 7 }],
  [2, { id: 2, title: 'Second post', body: 'Services should speak in domain language.', authorId: 8 }],
]);

let nextId = 3;

function findAll() {
  return [...posts.values()];
}

function findById(id) {
  return posts.get(Number(id)) || null;
}

function create(fields) {
  const record = { ...fields, id: nextId++ };
  posts.set(record.id, record);
  return record;
}

function update(id, patch) {
  const post = findById(id);

  if (!post) return null;

  const updatedPost = { ...post, ...patch, id: post.id };
  posts.set(post.id, updatedPost);

  return updatedPost;
}

function remove(id) {
  return posts.delete(Number(id));
}

module.exports = {
  findAll,
  findById,
  create,
  update,
  remove,
};
