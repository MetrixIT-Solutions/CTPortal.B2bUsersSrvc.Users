/**
 * Copyright (C) SkillworksIT Solutions Pvt Ltd - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skillworks IT <contact@skillworksit.com>, Aug 2024
 */

const config = require('config');

const cs = require('./CommonSrvc');
const buDaoimpl = require('../daos/daosimpls/B2bUsersDaosImpl');
const srvcImpl = require('../services/srvcimpls/B2bUsersSrvcImpl');
const buSrvcImpl = require('./srvcimpls/B2bUsersSrvcImpl');
const buDao = require('../daos/B2bUsersDaos');
const SetRes = require('../SetRes');
const {errMsgs} = require('../consts/B2bUsersConsts.json');
const apiCalls = require('../ApiCalls');

const postB2BUserCreate = (req, tData, callback) => {
  const reqBody = JSON.parse(req.body.userData);
  const file = req.file || {};
  const genSalt = cs.genSalt(config.mySaltLen);
  const pswObj = cs.encryptStr(reqBody.password, genSalt);
  const obj = buDaoimpl.userCreateObj(reqBody, pswObj, file, tData);
  buDao.commonCreateFunc(obj, (resObj) => {
    if (resObj.status != '200') {
      if (req.file) {
        const filesPath = [req.file];
        cs.dltFolder(filesPath);
      }
    }
    callback(resObj);
  });
}

const getB2bUsrsList = (reqBody, tData, callback) => {
  const obj = buDaoimpl.getB2bUsrsList(reqBody, tData);
  srvcImpl.getB2bUsrsListWithAsync(reqBody.actPgNum, reqBody.rLimit, obj.query, obj.sort, obj.countQuery, callback);
}

const getB2BUserView = (id, tData, callback) => {
  const obj = buDaoimpl.userView(id, tData);
  buDao.getB2BUserView(obj, callback);
}

const putB2BUserUpdate = (req, tData, callback) => {
  const reqBody = JSON.parse(req.body.userData);
  const obj = buDaoimpl.setUserUpdateObj(req, reqBody, tData.tokenData);
  buDao.putB2BUserUpdate(obj.query, obj.updateObj, (resObj) => {
    callback(resObj);
    buSrvcImpl.userUpdate(resObj, req);
    if(resObj.status == '200') {
      const usrData = resObj.resData.result;
      const data = buDaoimpl.prfUsrUpdate(usrData, tData.tokenData);  
      buDao.putB2BUserUpdateMany(data.query, data.updateObj, (resObj) => {});
      !reqBody.checkData && apiCalls.leadsUpdate(usrData, tData.ctpb2batoken, (err, resData) => {});
      !reqBody.checkData && apiCalls.submissionUpdate(usrData, tData.ctpb2batoken , (err, resData) => {});
      !reqBody.checkData && apiCalls.interviewUpdate(usrData, tData.ctpb2batoken , (err, resData) => {});
    }
  });
}
const postB2BUserInvite = (deviceInfo, reqBody, tData, callback) => {
  const getEmail = buDaoimpl.findEmailId(reqBody.emID, tData);
  buDao.getB2BUserView(getEmail, (resData) => {    
    if (resData.status == '200') {
      if (reqBody.resendInvtn && resData.resData.result.uStatus === 'Open') {
        srvcImpl.reSendEmail(resData, deviceInfo, tData, callback);
      } else {
        const ue = SetRes.uniqueErr(errMsgs.reInvMsg);
        callback(ue);
      }
    } else {
      const obj = buDaoimpl.postB2BUserInviteCrt(reqBody, tData);
      buDao.commonCreateFunc(obj, (resObj1) => {
        if (resObj1.status === '200') {
          const tokenGen = cs.generateAccessToken();
          const crtData = buDaoimpl.userSsCrt(deviceInfo, tokenGen, resObj1.resData.result);
          buDao.commonCreateFunc(crtData, (resObj2) => {});
          srvcImpl.sendEmail(reqBody, tokenGen, tData, (err, resObj) => {});

          const succ = SetRes.successRes('User Create SuccessFully');
          callback(succ);
        } else callback(SetRes.saveTrxFailed('Send-Mail failed'));
      });
    }
  });
}

const postB2BUserStatusUpdate = (recordid, reqBody, tData, callback) => {
  const obj = buDaoimpl.postB2BUserStatusUpdate(recordid, reqBody, tData);
  buDao.putB2BUserUpdate(obj.query, obj.updateObj, (resObj) => {
    if (resObj.status == '200') {
      callback(SetRes.successRes('Status update sucess'));
      if (resObj.resData.result.uStatus == 'Inactive') {
        const obj = buDaoimpl.usrSecDelete(recordid);
        buDao.deleteB2BUserSsns(obj, resObj => { });
      }
    } else callback(resObj);
  });
}

const putB2BUserDelete = (reqBody, recordid, tData, callback) => {
  const obj = buDaoimpl.putB2BUserDelete(reqBody, recordid, tData);
  buDao.putB2BUserUpdate(obj.query, obj.deleteObj, resObj => {
    if(resObj.status === '200') {
      buDao.deleteB2BUserSsns(obj.ssnQry, (resObj1) => {});
      callback(SetRes.successRes('Deleted successfully'));
        const obj = buDaoimpl.usrSecDelete(recordid);
        buDao.deleteB2BUserSsns(obj, resObj => { });
    } else if(resObj.status === '194') callback(SetRes.deleteFailed());
    else callback(resObj);
  });
}

const putB2BUserPwsdChange = (recordid, reqBody, tData, callback) => {
  const passObj = buSrvcImpl.passObj(reqBody);
  if (passObj?.salt) {
    const obj = buDaoimpl.putB2BUserPwsdChange(recordid, passObj, tData);
    buDao.putB2BUserUpdate(obj.query, obj.updateObj, (resObj) => {
      if (resObj.status == '200') {
        callback(SetRes.successRes('Password update sucess'));
      } else callback(resObj);
    });
  } else {
    callback(SetRes.updateFailed('Password update failed'));
  }
}

const getB2BUserViewForCndte = (id, callback) => {
  const obj = buDaoimpl.userViewData(id);
  buDao.getB2BUserViewData(obj, callback);
}

const getB2BUserData = (id, callback) => {
  const qObj = buDaoimpl.getB2BUserData(id);  
  buDao.getB2BUserSelectedKeys(qObj, callback);
}

const getB2bUsrsReportList = (reqBody, tData, callback) => {
  const qry = buDaoimpl.rUsrListQry(reqBody, tData);
  buDao.getB2bUsrsReportList(qry, callback);
}

const getB2bUsrsTotalList = (reqBody, tData, callback) => {
  const obj = buDaoimpl.totalListQuery(reqBody, tData);
  buDao.getB2bUsrsTotalList(obj, callback);
}

const getB2bRoleUsr = (reqBody, tData, callback) => {
  const qry = buDaoimpl.roleUserQry(reqBody.userRole, tData);
  buDao.getB2BUserView(qry, callback);
}

const getRegUsrData = (id, callback) => {
  const getObj = buDaoimpl.getRegUsrData(id);
  buDao.getUsrScnData(getObj, (resObj) => {
    if (resObj.status == '200') {
      const query = buDaoimpl.getRegUsrData(resObj.resData.result.uid);
      buDao.getB2BUserView(query, (uResData) => {
        if(uResData.status === '200') {
          !uResData.resData.result.delFlag ? callback(uResData) : callback(SetRes.noData({}));
        } else callback(uResData);
      });
    } else callback(resObj);
  });
}

const putB2BRegisterUserUpdate = (recordId, ssnId, reqBody, callback) => {
  const obj = buDaoimpl.regUsrUpdateData(recordId, reqBody);
  const qry = buDaoimpl.getRegUsrData(ssnId);
  buDao.putB2BUserUpdate(obj.query, obj.updateObj, resObj => {
    resObj.status === '200' && buDao.deleteB2BUserSsns(qry, (resObj1) => {});
    resObj.status === '200' && srvcImpl.regSendEmail(resObj.resData.result, (resObj2) => {});
    callback(resObj);
  });
}

const getB2BUserTeam = (id, tData, callback) => {
  const qry = buDaoimpl.userTeamQry(id, tData);
  buDao.getB2BUserView(qry, callback);
}

const putB2BProfileUserUpdate = (reqBody, tData, callback) => {  
  const query = buDaoimpl.prfUsrUpdate(reqBody, tData);
  buDao.putB2BUserUpdateMany(query.query, query.updateObj, (resObj) => {
    if (resObj.status == '200') {
      callback(SetRes.successRes('Profile update sucess'));
    } else callback(resObj)
  })
}

module.exports = {
  postB2BUserCreate, getB2bUsrsList, getB2BUserView, putB2BUserUpdate, postB2BUserInvite, postB2BUserStatusUpdate, putB2BUserDelete,
  putB2BUserPwsdChange, getB2BUserViewForCndte, getB2BUserData, getB2bUsrsReportList, getB2bUsrsTotalList, getB2bRoleUsr,  getRegUsrData, putB2BRegisterUserUpdate,
  getB2BUserTeam, putB2BProfileUserUpdate
};