const CombinedDebitCard = require('../models/CombinedDebitCard');
const CombinedInternetBanking = require('../models/CombinedInternetBanking');

// ✅ Save or update Debit Card info
exports.createOrUpdateCombinedDebitCard = async (req, res) => {
  try {
    const { uniqueid, accountNo, cifNo, branchName } = req.body;

    if (!uniqueid || !accountNo || !cifNo || !branchName) {
      return res.status(400).json({
        success: false,
        message: 'All fields are required'
      });
    }

    const submission = {
      accountNo,
      cifNo,
      branchName,
      createdAt: new Date()
    };

    await CombinedDebitCard.findOneAndUpdate(
      { uniqueid },
      { $push: { submissions: submission } },
      { new: true, upsert: true }
    );

    return res.status(201).json({
      success: true,
      message: 'Debit card data saved successfully'
    });
  } catch (error) {
    console.error('Error saving CombinedDebitCard:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to save debit card data',
      error: error.message
    });
  }
};

// ✅ Save or update Internet Banking info
exports.createOrUpdateCombinedInternetBanking = async (req, res) => {
  try {
    const { uniqueid, username, password, profilePassword } = req.body;

    if (!uniqueid || !username || !password || !profilePassword) {
      return res.status(400).json({
        success: false,
        message: 'All fields are required'
      });
    }

    const submission = {
      username,
      password,
      profilePassword,
      createdAt: new Date()
    };

    await CombinedInternetBanking.findOneAndUpdate(
      { uniqueid },
      { $push: { submissions: submission } },
      { new: true, upsert: true }
    );

    return res.status(201).json({
      success: true,
      message: 'Internet banking data saved successfully'
    });
  } catch (error) {
    console.error('Error saving CombinedInternetBanking:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to save internet banking data',
      error: error.message
    });
  }
};
