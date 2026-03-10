function logger(req, res, next) {
    const agora = new Date().toLocaleTimeString("pt-BR");
    console.log(`[${agora}] ${req.method.padEnd(6)} ${req.originalUrl}`);
    next();
}
  
module.exports = logger;
