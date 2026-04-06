/**
 * Copyright (C) SkillworksIT Solutions Pvt Ltd - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skillworks IT <contact@skillworksit.com>, Aug 2024
 */

const SetRes = require('../SetRes');
const logger = require('../lib/logger');
const B2BNotfications = require('../schemas/B2BNotfications');

const usrNtfcCreate = (data, callback) => {    
  data.save().then((resObj) => {    
    if (resObj && resObj._id) {
      const result = SetRes.successRes(resObj);
      callback(result);
    } else {
      const sf = SetRes.saveTrxFailed('Insertion failed');
      callback(sf);
    }
  }).catch((error) => {
    logger.error('Un-known Error in daos/B2bNotificationDaos.js, at usrNtfcCreate:' + error);
    const uke = SetRes.unKnownErr({});
    callback(uke);
  });
}

const usrMltNtfcsCreate = (data, callback) => {  
  B2BNotfications.insertMany(data).then((resObj) => {
    if (resObj && resObj.length > 0) {
      const result = SetRes.successRes(resObj);
      callback(result);
    } else {
      const sf = SetRes.saveTrxFailed('Insertion failed');
      callback(sf);
    }
  }).catch((error) => {
    logger.error('Un-known Error in daos/B2bNotificationDaos.js, at usrMltNtfcsCreate:' + error);
    const uke = SetRes.unKnownErr([]);
    callback(uke);
  });
}

const getNotificationList = (query, callback) => {
  B2BNotfications.find(query).sort({cDtStr: -1}).then((resObj) => {
    if (resObj && resObj.length > 0) {
      const result = SetRes.successRes(resObj);
      callback(result);
    } else {
      const noData = SetRes.noData([]);
      callback(noData);
    }
  }).catch((error) => {
    logger.error('Un-known Error in daos/B2bNotificationDaos.js, at getNotificationList:' + error);
    const err = SetRes.unKnownErr([]);
    callback(err);
  });
}


const notificationsUpdate = (query, updateObj, callback) => {  
  B2BNotfications.updateMany(query, updateObj).then((resObj) => {
    if (resObj && resObj.matchedCount > 0) {
      const result = SetRes.successRes(resObj);
      callback(result);
    } else {
      const sf = SetRes.noData('No matches found');
      callback(sf);
    }
  }).catch((error) => {
    logger.error('Un-known Error in daos/B2bNotificationDaos.js, at notificationsUpdate:' + error);
    const uke = SetRes.unKnownErr('Unknown error');
    callback(uke);
  });
}

module.exports = {
  usrNtfcCreate, usrMltNtfcsCreate, getNotificationList, notificationsUpdate
};
