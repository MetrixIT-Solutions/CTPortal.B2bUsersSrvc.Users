/**
 * Copyright (C) SkillworksIT Solutions Pvt Ltd - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skillworks IT <contact@skillworksit.com>, Aug 2024
 */

var fs = require('fs');
const config = require('config');
const cs = require('../CommonSrvc');
const logger = require('../../lib/logger');
const sendMail = require('../../../config/mail');
const { errMsgs, admn } = require('../../consts/B2bUsersConsts.json');
const SetRes = require('../../SetRes');
const usrDaoimpl = require('../../daos/daosimpls/B2bUsersDaosImpl');
const b2bUsrdao = require('../../daos/B2bUsersDaos');
const ApiCalls = require('../../ApiCalls');
const async = require('async');

const userUpdate = (resObj, req) => {
  const reqBody = JSON.parse(req.body.userData);
  if (resObj.status !== '200' && obj.updateObj.piPath) {
    const filesPath = [req.file];
    cs.dltFolder(filesPath);
  } else if (resObj.status == '200') {
    const pathData = reqBody.iPath ? reqBody.iPath.split(config.apiHost) : '';
    const path = pathData.length ? pathData[1] : '';
    if (req.file && fs.existsSync(path)) {
      fs.unlink(path, (err) => {
        err && logger.error('Un-Known Error in services/B2bUsersSrvcImpl.js, at userUpdate - fs.unlink:' + err);
      });
    } else if (!reqBody.iconPath && reqBody.iPath) {
      const folderData = path.split(req.params.imgid);
      const folder = folderData.length ? folderData[0] : ''
      const filesPath = [{ destination: folder + req.params.imgid }];
      cs.dltFolder(filesPath);
    }
  }
};

const reSendEmail = (resObj, devInfo, tData, callback) => {  
  const query = usrDaoimpl.getSsnDataByUser(resObj.resData.result, tData);  
  b2bUsrdao.deleteB2BUserSsns(query, (resObj1) => {
    if (resObj1.status == '200') {
      const acTknGen = cs.generateAccessToken();
      createUsrSsn(resObj, acTknGen, devInfo);
      sendEmail(resObj.resData.result, acTknGen, tData, (err, resObj2) => { 
        if (resObj2 && resObj2.accepted && resObj2.accepted.length) {
          const res = SetRes.successRes(errMsgs.invSucs);
          callback(res);
        } else {
          const ue = SetRes.unKnownErr(errMsgs.invFld);
          callback(ue);
        }
      });
    } else {
      const ue = SetRes.unKnownErr(errMsgs.invFld);
      callback(ue);
    }
  })
}

const sendEmail = (usrData, atoken, tData, callback) => {
  const email = usrData.emID;
  const mailSub = 'CT Portal Account Registration';
  const name = usrData.fName ? usrData.fName : 'User'
  const bn = tData.bn;
  const link = admn[tData?.bc] + 'register/' + atoken;
  const content = `
    <p>Dear ${name}</p>
    <p>Welcome to <b>${bn}!</b></p>
    <p>You are inviated to input your account information.</p>
    <p><a target='_blank' href='${link}'>Click here</a> to input your acount details (or) Open Link: ${link}</p>
    <p>If you have any queries, feel free to reach us at ${tData.eid}.</p>
    <p>Sincerely,</p>
    <p><b>${bn}</b> Team</p>
  `;
  const body = { org: tData.org, b2b: tData.b2b};
  ApiCalls.getSmtpDetails(body, (err, resObj) => {
    if (resObj && resObj.status == '200') {
      const data = resObj.resData.result;
      if(data.smtp && data.smtpPort && data.senderMail && data.senderMailPswd && data.from){
        const smtpData = { service: data.service, host: data.smtp, port: data.smtpPort, user: data.senderMail, pass: data.senderMailPswd, from: data.from };
        sendMail.sendEMail(email, mailSub, content, smtpData, callback);
      } else {
        const smtpData = { service: 'gmail', host: config.smtp, port: config.smtpPort, user: config.senderMail, pass: config.senderMailPswd, from: config.from}
        sendMail.sendEMail(email, mailSub, content, smtpData, callback);
      }
    } else {
      const smtpData = { service: 'gmail', host: config.smtp, port: config.smtpPort, user: config.senderMail, pass: config.senderMailPswd, from: config.from}
      sendMail.sendEMail(email, mailSub, content, smtpData, callback);
    }
  })
  sendMail.sendEMail(email, mailSub, content, callback);
}

const createUsrSsn = (resObj, acTknGen, devInfo) => {
  if (resObj.status == '200') {
    const obj = usrDaoimpl.b2bEuSsnCreate(resObj.resData.result, acTknGen, devInfo);
    b2bUsrdao.commonCreateFunc(obj.ssnData, (resObj2) => {
      if (resObj2.status == '200') {
        b2bUsrdao.commonCreateFunc(obj.ssncData, (resObj3) => { });
      }
    });
  }
}

const passObj = (reqBody) => {
  const logPswdLav = reqBody.password ? cs.genSalt(32) : '';
  const logPswdObj = logPswdLav ? cs.encryptStr(reqBody.password, logPswdLav) : { salt: '', strHash: '' };
  return logPswdObj;
}

const getB2bUsrsListWithAsync = (actPgNum, rLimit, matchQuery, sort, countQuery, callback) => {
  async.parallel([
    function (cb1) {
      b2bUsrdao.getB2bUsrsList(actPgNum, rLimit, matchQuery, sort, (resObj1) => {        
        cb1(null, resObj1.resData.result);
      });
    },
    function (cb2) {
      b2bUsrdao.usersAggregateQuery(countQuery, (resObj2) => {    
        cb2(null, resObj2.resData.result);
      });
    },
  ], function (err, result) {    
    if (err) {
      logger.error('There was an Un-known Error occured in daos/B2bUsersSrvcImpl.js' + 'at getB2bUsrsListWithAsync:' + err);
    }
    let resArr = {}    
    if (result) {
      resArr = { userListCount: result[0].usrsCount, usersList: result[0].usrsList, CountByStatus: result[1] }
    } else {
      resArr = { userListCount: result[0].usrsCount, usersList: result[0].usrsList, CountByStatus: result[1] };
    }
    callback(SetRes.successRes(resArr));
  });
}

const regSendEmail = (reqBody, callback) => {
  const email = reqBody.iuPrimary.split(':')[1];
  const name = reqBody.name ? reqBody.name : 'User';
  const mailSub = `${reqBody.fName} - Submitted Registration`;
  const cmpName = reqBody.orgName || reqBody.b2bName;
  const content = `
    <p>Dear ${reqBody.iuName}</p>
    <p>We’re excited to inform you that the user you invited <b>${name}</b>, has successfully completed his/her registration.</p>

    <p><b>* Details of the submission:</b></p>
    <p>User Name: ${name}</p>
    <p>Email Address: ${reqBody.emID}</p>

    <p>You can review <b>${name}’s</b> information in the admin portal</p>

    <p>Best Rregards,</p>
    <p>The <b>${cmpName}</b> Team</p>
  `;
  const body = { org: reqBody.org, b2b: reqBody.b2b };
  ApiCalls.getSmtpDetails(body, (err, resObj) => {
    if (resObj && resObj.status == '200') {
      const data = resObj.resData.result;

      if (data.smtp && data.smtpPort && data.senderMail && data.senderMailPswd && data.from) {
        const smtpData = { service: data.service, host: data.smtp, port: data.smtpPort, user: data.senderMail, pass: data.senderMailPswd, from: data.from };
        sendMail.sendEMail(email, mailSub, content, smtpData, callback);
      } else {
        const smtpData = { service: 'gmail', host: config.smtp, port: config.smtpPort, user: config.senderMail, pass: config.senderMailPswd, from: config.from }
        sendMail.sendEMail(email, mailSub, content, smtpData, callback);
      }
    } else {
      const smtpData = { service: 'gmail', host: config.smtp, port: config.smtpPort, user: config.senderMail, pass: config.senderMailPswd, from: config.from }
      sendMail.sendEMail(email, mailSub, content, smtpData, callback);
    }
  });
  sendMail.sendEMail(email, mailSub, content, callback);
}

module.exports = {
  userUpdate, sendEmail, reSendEmail, createUsrSsn, passObj, getB2bUsrsListWithAsync, regSendEmail
};
