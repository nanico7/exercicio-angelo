export const chamarApi = (req, res, next) => {
    console.info("[Middleware] API chamada em:", new Date().toISOString());
    return next();
};
