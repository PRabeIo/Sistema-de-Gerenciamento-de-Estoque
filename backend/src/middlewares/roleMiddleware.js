

export function roleMiddleware(rolesPermitidos) {
  return (req, res, next) => {
    if (!rolesPermitidos.includes(req.usuario.role)) {
      return res.status(403).json({ mensagem: 'Acesso negado' });
    }
    next();
  };
}
