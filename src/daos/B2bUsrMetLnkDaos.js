/**
 * Copyright (C) SkillworksIT Solutions Pvt Ltd - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skillworks IT <contact@skillworksit.com>, Aug 2024
 */

const SetRes = require('../SetRes');
const logger = require('../lib/logger');
const B2BUsersMeetings = require('../schemas/B2BUsersMeetings');

const commonCreateFunc = (createObj, callback) => {
  createObj.save().then((resObj) => {
    if (resObj._id) {
      const result = SetRes.successRes(resObj);
      callback(result);
    } else {
      const sf = SetRes.saveTrxFailed('Insertion failed');
      callback(sf);
    }
  }).catch((error) => {
    logger.error('Un-known Error in daos/B2bUsrMetLnkDaos.js, at commonCreateFunc:' + error);
    const err = SetRes.unKnownErr({});
    callback(err);
  });
};

const getB2bUsrsMeetingList = (query, callback) => {
  let resultObj = { usrsMetLinkCount: 0, usrsMetLinkList: [] };
  B2BUsersMeetings.find(query).sort({uDtStr: -1}).then((resObj) => {
    if (resObj && resObj.length > 0) {
      resultObj = { usrsMetLinkCount: resObj.length, usrsMetLinkList: resObj };
      const result = SetRes.successRes(resultObj);
      callback(result);
    } else {
      const result = SetRes.noData(resultObj);
      callback(result);
    }
  }).catch((error) => {
    logger.error('Un-known Error in daos/B2bUsrMetLnkDaos.js, at getB2bUsrsMeetingList:' + error);
    const uke = SetRes.unKnownErr(resultObj);
    callback(uke);
  });
}

const getB2bUsrsMeetingView = (query, callback) => {
  B2BUsersMeetings.findOne(query).then((resObj) => {
    if (resObj && resObj._id) {
      const result = SetRes.successRes(resObj);
      callback(result);
    } else {
      const noData = SetRes.noData({});
      callback(noData);
    }
  }).catch((error) => {
    logger.error('Un-known Error in daos/B2bUsrMetLnkDaos.js, at getB2bUsrsMeetingView:' + error);
    const err = SetRes.unKnownErr({});
    callback(err);
  })
}

const b2bUsrsMeetingUpdate = (query, updateObj, callback) => {
  B2BUsersMeetings.findOneAndUpdate(query, updateObj, { new: true }).then((resObj) => {
    if (resObj && resObj._id) {
      const result = SetRes.successRes(resObj);
      callback(result);
    } else {
      const uf = SetRes.updateFailed({});
      callback(uf);
    }
  }).catch((error) => {
    logger.error('Un-known Error in daos/B2bUsrMetLnkDaos.js, at b2bUsrsMeetingUpdate:' + error);
    const err = SetRes.unKnownErr({});
    callback(err);
  });
}

const b2bUsrsMeetingDelete = (query, callback) => {
  B2BUsersMeetings.findOneAndDelete(query).then((resObj) => {
    const result = SetRes.successRes('Meeting link has been deleted successfully.');
    callback(result);
  }).catch((error) => {
    logger.error('Un-known Error in daos/B2bUsrMetLnkDaos.js, at b2bUsrsMeetingDelete:' + error);
    const err = SetRes.unKnownErr('Meeting link delete failed');
    callback(err);
  });
}

module.exports = {
  commonCreateFunc, getB2bUsrsMeetingList, getB2bUsrsMeetingView, b2bUsrsMeetingUpdate, b2bUsrsMeetingDelete
};
