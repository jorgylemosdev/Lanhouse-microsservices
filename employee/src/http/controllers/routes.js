const { Router } = require("express");
const { RegisterController } = require("./register");
const { CredentialsController } = require("./credentials");
const { ProfileController } = require("./profile");
const { internalCrendetials } = require("../middlewares/internalCredentials");

const router = Router();

/** Employee External */
router.post("/", RegisterController);
router.get("/profile", ProfileController);

/** Internal */
router.get(
  "/internal/credentials",
  [internalCrendetials],
  CredentialsController
);

/** Test routes */
router.get("/test", (req, res) => {
  res.send("Employee is working!");
});

module.exports = {
  UserRoutes: router,
};
