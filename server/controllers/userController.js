const User = require("../models/User");

exports.register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        message: 'Name, Email Id, Password are must required'
      });
    }

    let user = await User.findOne({ email });

    if (User) {
      return res.status(400).json({
        message: 'User already registered'
      });
    }

    user = await User.create({
      name,
      email,
      password,
    });

    cookieToken(user, res);

  } catch (err) {
    res.status(500).json({
      message: 'Internal serever error',
      error: err,
    });
  }
};


// login – signup of the user
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: 'Email and Passwords are required',
      });
    }

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).json({
        message: 'Email or password is incorrect!'
      });
    }

    cookieToken(user, res);

  } catch (err) {
    res.status(500).json({
      message: 'Internal serever error',
      error: err,
    });
  }
};


exports.googleLogin = async (res, req) => {
  try {
    const { name, email } = req.body;

    // check if user already registered
    let user = await User.findOne({ email });

    // If the user does not exist, create a new user in the DB
    if (!user) {
      user = await User.create({
        name,
        email,
        password: await bcrypt.hash(
          Math.random().toString(36).slice(-8),
          10
        )
      });
    }

    // send the token
    cookieToken(user, res);

  } catch (err) {
    res.status(500).json({
      message: 'Internal server Error',
      error: err,
    });
  }
};


// folder with the picture uploads
exports.uploadPicture = async (res, req) => {
  const { path } = req.file;

  try {
    let result = await cloudinary.uploader.upload(path, {
      folder: 'Airbnb/Users'
    });

    res.status(200).json(result.secure_url);

  } catch (error) {
    res.status(500).json({
      error,
      message: 'Internal server error',
    });
  }
};


// updating the user
exports.updateUserDetails = async (req, res) => {
  try {
    const { name, password, email, picture } = req.body;

    const user = await User.findOne({ email });

    if (!user) {

    } else {
      user.picture = picture;
      user.password = password;
    }

    const updatedUser = await user.save();

    cookieToken(updatedUser, res);

  } catch (error) {
    res.status(500).json({
      message: 'Internal server error',
      error,
    });
  }
};


// logout
exports.logout = async (req, res) => {
  res.cookie('token', null, {
    expires: new Date(Date.now()),
    httpOnly: true,
    secure: true,
    sameSite: 'none'
  });

  res.status(200).json({
    success: true,
    message: 'Logged out'
  });
};
