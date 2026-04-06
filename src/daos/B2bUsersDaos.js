/**
 * Copyright (C) SkillworksIT Solutions Pvt Ltd - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skillworks IT <contact@skillworksit.com>, Aug 2024
 */

const SetRes = require('../SetRes');
const logger = require('../lib/logger');
const B2BUsers = require('../schemas/B2BUsers');
const B2BUsersSsns = require('../schemas/B2BUsersSsns');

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
    if (error?.keyPattern && (error.keyPattern?.myPrimary || error.keyPattern?.refUID)) {
      const uniq = error.keyPattern.myPrimary ? 'User already exists with the given Email' : 'User already exists with the given User ID';
      logger.error('Uniqueness Error in daos/B2bUsersDaos.js, at commonCreateFunc:' + error);
      const err = SetRes.uniqueErr(uniq);
      callback(err);
    } else {
      logger.error('Un-known Error in daos/B2bUsersDaos.js, at commonCreateFunc:' + error);
      const err = SetRes.unKnownErr({});
      callback(err);
    }
  });
};

const getB2bUsrsList = (crntPgNum, rLimit, obj, sort, callback) => {
  let resultObj = { usrsCount: 0, usrsList: [] };
  B2BUsers.find(obj).sort(sort).skip((crntPgNum - 1) * rLimit).limit(rLimit).then((resObj) => {
    if (resObj && resObj.length > 0) {
      usrGetTotalCount(obj, resObj, callback);
    } else {
      const result = SetRes.noData(resultObj);
      callback(result);
    }
  }).catch((error) => {
    logger.error('Un-known Error in daos/B2bUsersDaos.js, at getB2bUsrsList:' + error);
    const uke = SetRes.unKnownErr(resultObj);
    callback(uke);
  });
}

const getB2BUserView = (query, callback) => {
  B2BUsers.findOne(query).then((resObj) => {
    if (resObj && resObj._id) {
      const result = SetRes.successRes(resObj);
      callback(result);
    } else {
      const noData = SetRes.noData({});
      callback(noData);
    }
  }).catch((error) => {
    logger.error('Un-known Error in daos/B2bUsersDaos.js, at getB2BUserView:' + error);
    const err = SetRes.unKnownErr({});
    callback(err);
  })
}

const putB2BUserUpdate = (query, updateObj, callback) => {
  B2BUsers.findOneAndUpdate(query, updateObj, { new: true }).then((resObj) => {
    if (resObj && resObj._id) {
      const result = SetRes.successRes(resObj);
      callback(result);
    } else {
      const uf = SetRes.updateFailed({});
      callback(uf);
    }
  }).catch((error) => {
    if (error.keyPattern && error.keyPattern.myPrimary || error.keyPattern && error.keyPattern.refUID) {
      const uniq = error.keyPattern.myPrimary ? 'User already exists with the given Email' : 'User already exists with the given User ID';
      logger.error('Uniqueness Error in daos/B2bUsersDaos.js, at commonCreateFunc:' + error);
      const err = SetRes.uniqueErr(uniq);
      callback(err);
    } else {
      logger.error('Un-known Error in daos/B2bUsersDaos.js, at commonCreateFunc:' + error);
      const err = SetRes.unKnownErr({});
      callback(err);
    }
  })
}

const deleteB2BUserSsns = (query, callback) => {
  B2BUsersSsns.deleteMany(query).then((resObj) => {
    // if (resObj && resObj.deletedCount > 0) {
      const result = SetRes.successRes('Sessions delete success');
      callback(result);
    // } else {
    //   const noData = SetRes.noData({});
    //   callback(noData);
    // }
  }).catch((error) => {
    logger.error('Un-known Error in daos/B2bUsersDaos.js, at deleteB2BUserSsns:' + error);
    const err = SetRes.unKnownErr({});
    callback(err);
  });
}

const getB2BUserViewData = (obj, callback) => {
  B2BUsers.findOne(obj.query, obj.project).then((resObj) => {
    if (resObj && resObj._id) {
      const result = SetRes.successRes(resObj);
      callback(result);
    } else {
      const noData = SetRes.noData({});
      callback(noData);
    }
  }).catch((error) => {
    logger.error('Un-known Error in daos/B2bUsersDaos.js, at getB2BUserViewData:' + error);
    const err = SetRes.unKnownErr({});
    callback(err);
  })
}

const getB2BUserSelectedKeys = (qObj, callback) => {
  B2BUsers.findOne(qObj.query, qObj.kysObj).then((resObj) => {
    if (resObj && resObj._id) {
      const result = SetRes.successRes(resObj);
      callback(result);
    } else {
      const noData = SetRes.noData({});
      callback(noData);
    }
  }).catch((error) => {
    logger.error('Un-known Error in daos/B2bUsersDaos.js, at getB2BUserView:' + error);
    const err = SetRes.unKnownErr({});
    callback(err);
  })
}

const getB2bUsrsReportList = (query, callback) => {
  B2BUsers.find(query).sort({urSeq: -1, cDtStr: -1}).then((resObj) => {
    if (resObj && resObj.length > 0) {
      const result = SetRes.successRes(resObj);
      callback(result);
    } else {
      const noData = SetRes.noData([]);
      callback(noData);
    }
  }).catch((error) => {
    logger.error('Un-known Error in daos/B2bUsersDaos.js, at getB2bUsrsReportList:' + error);
    const err = SetRes.unKnownErr([]);
    callback(err);
  })
}

const getB2bUsrsTotalList = (obj, callback) => {
  B2BUsers.find(obj.query, obj.project).sort({cDtStr: -1}).then((resObj) => {
    if (resObj && resObj.length > 0) {
      const result = SetRes.successRes(resObj);
      callback(result);
    } else {
      const noData = SetRes.noData([]);
      callback(noData);
    }
  }).catch((error) => {
    logger.error('Un-known Error in daos/B2bUsersDaos.js, at getB2bUsrsTotalList:' + error);
    const err = SetRes.unKnownErr([]);
    callback(err);
  })
}

const getUsrScnData = (query, callback) => {
  B2BUsersSsns.findOne(query).then((resObj) => {
    if (resObj && resObj._id){
      const result = SetRes.successRes(resObj);
      callback(result);
    } else {
      const noData = SetRes.noData({});
      callback(noData);
    }
  }).catch((error) => {
    logger.error('Un-known Error in daos/B2bUsersDaos.js, at getUsrScnData:' + error);
    const err = SetRes.unKnownErr({});
    callback(err);
  });
}

const usersAggregateQuery = (query, callback) => {
  B2BUsers.aggregate(query).then((resObj) => {
    if (resObj && resObj.length > 0) {
      const result = SetRes.successRes(resObj);
      callback(result);
    } else {
      const noData = SetRes.noData([]);
      callback(noData);
    }
  }).catch((error) => {
    logger.error('Un-known Error in daos/B2bUsersDaos.js, at usersAggregateQuery:' + error);
    const err = SetRes.unKnownErr([]);
    callback(err);
  });
}

const putB2BUserUpdateMany = (query, updateObj, callback) => {
  B2BUsers.updateMany(query, updateObj).then((resObj) => {
    if (resObj && resObj?.modifiedCount > 0) {
      const result = SetRes.successRes(resObj);
      callback(result);
    } else {
      const noData = SetRes.noData({});
      callback(noData);
    }
  }).catch((error) => {
    logger.error('Un-known Error in daos/B2bUsersDaos.js, at getB2BUserView:' + error);
    const err = SetRes.unKnownErr({});
    callback(err);
  })
}

module.exports = {
  commonCreateFunc, getB2bUsrsList, getB2BUserView, putB2BUserUpdate, deleteB2BUserSsns, getB2BUserViewData, getB2BUserSelectedKeys, getB2bUsrsReportList, getB2bUsrsTotalList, getUsrScnData,
  usersAggregateQuery, putB2BUserUpdateMany
};

const usrGetTotalCount = (query, resObj, callback) => {
  let resultObj = { usrsCount: resObj.length, usrsList: resObj };
  B2BUsers.countDocuments(query).then((resultCount) => {
    if (resultCount) {
      resultObj = { usrsCount: resultCount, usrsList: resObj };
      const result = SetRes.successRes(resultObj);
      callback(result);
    } else {
      const result = SetRes.successRes(resultObj);
      callback(result);
    }
  }).catch((errCount) => {
    logger.error('Unknown Error in daos/B2bUsersDaos.js, at usrGetTotalCount(countDocuments):' + errCount);
    const result = SetRes.successRes(resultObj);
    callback(result);
  });
}