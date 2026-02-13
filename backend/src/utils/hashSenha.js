import bcrypt from 'bcrypt';

export async function hashSenha(senha) {
  const salt = 10;
  return await bcrypt.hash(senha, salt);
}

export async function compareSenha(senha, hash) {
  return await bcrypt.compare(senha, hash);
}
