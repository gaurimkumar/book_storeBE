const userModel = require("../models/userModel");

exports.updateProfile = async (req, res) => {
  try {
    let { name, currentPswd, password, bio, profilePic } = req.body;
    let email = req.userMail;

    let updatedProfilePic = req.file ? req.file.filename : profilePic;

    let existingUser = await userModel.findOne({ email });

    if (currentPswd) {
      let isPswdMatch = await bcrypt.compare(
        currentPswd,
        existingUser.password,
      );

      if (isPswdMatch) {
        let hashedPSWD = await bcrypt.hash(password, 12);

        let updatedUser = await userModel.findOneAndUpdate(
          { email },
          {
            $set: {
              userName: name,
              password: hashedPSWD,
              profilePic: updatedProfilePic,
              bio,
            },
          },
          { new: true },
        );

        res.status(200).json(updatedUser);
      } else {
        res.status(401).json({ message: "incorrect password" });
      }
    } else {
      let updatedUser = await userModel.findOneAndUpdate(
        { email },
        { $set: { userName: name, bio, profilePic: updatedProfilePic } },
        { new: true },
      );
      res.status(200).json(updatedUser);
    }
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "something went wrong in the server" });
  }
};

exports.getAllUsers = async (req, res) => {
  try {
    let allUsers = await userModel.find({
      userType: { $ne: "admin" },
    });

    res.status(200).json(allUsers);
    console.log(error);
    res.status(500).json({ message: "something went wrong in the server" });
  } catch (error) {}
};

exports.deleteUser = async (req, res) => {
  try {
    let { id } = req.params;
    let deletedUser = await userModel.findByIdAndDelete(id);
    res.status(200).json({ message: "succesfully deleted" });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Something went wrong in the server" });
  }
};
