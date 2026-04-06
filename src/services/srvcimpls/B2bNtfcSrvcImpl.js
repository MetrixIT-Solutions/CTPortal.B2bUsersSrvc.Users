/**
 * Copyright (C) SkillworksIT Solutions Pvt Ltd - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skillworks IT <contact@skillworksit.com>, Aug 2024
 */

const async = require('async');

const logger = require('../../lib/logger');
const SetRes = require('../../SetRes');
const ntfcDaoImpl = require('../../daos/daosimpls/B2bUsersNtfcDaoImpl');
const ntfcDao = require('../../daos/B2bNotificationDaos');
const B2bNotificationDaos = require('../../daos/B2bNotificationDaos');

const subNtfcCreate = (reqBody, users, callback) => {
  setSubUsersData(reqBody, users, 0, [], callback);
};

module.exports = {
  subNtfcCreate
}

const setSubUsersData = (reqBody, ntfcUsrData, i, result, callback) => {
  if(i < ntfcUsrData.length) {
    const data = ntfcUsrData[i];      
    const setNtfcData = ntfcDaoImpl.setSubLoopNtfc(data, reqBody);
    result.push(setNtfcData);
    setSubUsersData(reqBody, ntfcUsrData, i+1, result, callback);
  } else {
    if(result.length){
      ntfcDao.usrMltNtfcsCreate(result, callback);
    } else {
      const result = SetRes.noData([]);
      callback(result);
    }
  }
}