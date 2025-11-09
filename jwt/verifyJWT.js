const jwt = require("jsonwebtoken");
require("dotenv").config;
//import promisfy from 'util';

const verifyToken = (roles = []) => {
  return async (req, res, next) => {
    const authHeader = req.headers.authorization;
    //console.log(authHeader)
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ message: "No token provided" });
    }
    const token = authHeader.split(" ")[1];
    //const verifyJwt = promisify(jwt.verify); //for promisifying jwt.verify using util.promisify(alternative for verifying and dcoding token)
    if (!token) {
      return res
        .status(401)
        .json({ message: "Access denied. No token provided." });
    }
    try {
      const decoded = await new Promise((resolve, reject) => {
        jwt.verify(token, process.env.JWT_SECRET, (err, decodedData) => {
          if (err) {
            //console.log(new Date(err.expiredAt * 1000));
            return reject(err);
          }
          resolve(decodedData);
        });
      });

      // Role check
      if (roles.length && !roles.includes(decoded.role)) {
        return res.status(403).json({ message: "Access denied" });
      }
      //console.log(new Date(decoded.exp * 1000).toLocaleString());
      req.user = decoded;
      next();
    } catch (err) {
      return res
        .status(403)
        .json({ message: "Invalid token or expired", error: err.message });
    }
  };

  /*
    // Alternative for verifying and decoding the token using synchronous verification
    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET); // sync call

      if (roles.length && !roles.includes(decoded.role)) {
        return res.status(403).json({ message: 'Access denied' });
      }

      req.user = decoded;
      next();
    } catch (err) {
      res.status(403).json({ message: 'Invalid token', error: err.message });
    }
    */
  /*
    // Alternative for verifying and decoding the token using error-first callback style
    jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
      if (err) return res.status(403).json({ message: 'Invalid token' });

      if (roles.length && !roles.includes(decoded.role)) {
        return res.status(403).json({ message: 'Access denied' });
      }

      req.user = decoded;
      next();
    });
    */

  /*
    // Alternative for verifying and decoding the token using Promise
    new Promise((resolve, reject) => {
      jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
        if (err) return reject({ status: 403, message: 'Invalid token' });
        resolve(decoded);
      });
    })
      .then((decoded) => {
        if (roles.length && !roles.includes(decoded.role)) {
          return res.status(403).json({ message: 'Access denied' });
        }
        req.user = decoded;
        next();
      })
      .catch((error) => {
        res.status(error.status || 500).json({ message: error.message || 'Server error' });
      });
    */

  /*
   // alternative for verifying and decoding the token using util.promisify to convert jwt.verify to a promise-based function
   verifyJwt(token, process.env.JWT_SECRET)
      .then((decoded) => {
        if (roles.length && !roles.includes(decoded.role)) {
          return res.status(403).json({ message: 'Access denied' });
        }
        req.user = decoded;
        next();
      })
      .catch((err) => {
        res.status(403).json({ message: 'Invalid token', error: err.message });
      });
   */
};

module.exports = verifyToken;
