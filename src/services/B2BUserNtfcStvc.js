/**
 * Copyright (C) SkillworksIT Solutions Pvt Ltd - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skillworks IT <contact@skillworksit.com>, Aug 2024
 */

const ntfcDaoImpl = require('../daos/daosimpls/B2bUsersNtfcDaoImpl');
const B2bNtfcSrvcImpl = require('../services/srvcimpls/B2bNtfcSrvcImpl');
const ntfcDao = require('../daos/B2bNotificationDaos');

const usrNtfcCreate = (reqBody, callback) => {
  const obj = ntfcDaoImpl.crtNtfcObj(reqBody);
  ntfcDao.usrNtfcCreate(obj, callback);
}
const usrMltNtfcsCreate = (reqBody, users, callback) => {  
  B2bNtfcSrvcImpl.subNtfcCreate(reqBody, users, callback);
}

const getNotificationList = (tData, callback) => {
  const query = ntfcDaoImpl.getNtfcList(tData);  
  ntfcDao.getNotificationList(query, callback);
}

const putNotificationUpdate = (reqBody, tData, callback) => {
  const obj = ntfcDaoImpl.ntfcUpdate(reqBody, tData);  
  ntfcDao.notificationsUpdate(obj.query, obj.updateObj, callback);
}

const putNotificationClearMsgUpdate = (tData, callback) => {
  const obj = ntfcDaoImpl.NtfcNlearMsgs(tData);  
  ntfcDao.notificationsUpdate(obj.query, obj.updateObj, callback);
}

module.exports = {
  usrNtfcCreate, usrMltNtfcsCreate, getNotificationList, putNotificationUpdate, putNotificationClearMsgUpdate
}