/**
 * Copyright (C) SkillworksIT Solutions Pvt Ltd - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skillworks IT <contact@skillworksit.com>, Aug 2024
 */

const fs = require('fs');
var { v4: uuidv4 } = require('uuid');
const config = require('config');
const moment = require('moment');

const cs = require('../../services/CommonSrvc');
const {user, userType, mpType} = require('../../consts/B2bUsersConsts.json');
const B2BUsers = require('../../schemas/B2BUsers');
const B2BUsersSsns = require('../../schemas/B2BUsersSsns');
const B2BUsersSsnsClsd = require('../../schemas/B2BUsersSsnsClsd');

const userCreateObj = (reqBody, pswObj, file, tData) => {
  const iObj = file?.filename ? setIconObj(file) : { pIcon: '', piPath: '', piActualName: '' };
  const obj = setUserData(reqBody, pswObj, iObj, tData);
  const data = new B2BUsers(obj);
  return data;
}

const getB2bUsrsList = (reqBody, tData) => {
  const searchStr = reqBody.searchStr || '';
  const orgObj = (tData.ut !== 'App' && tData.ut !== 'Tech' && tData.ur !== 'Super Admin') ? {org: tData.org} : {};
  const usObj = !reqBody?.statusData?.length && reqBody?.status ? {uStatus: reqBody.status} : {};
  const ut = reqBody.rType ? {userType: reqBody.rType} : {userType: {$nin: ['App', 'Tech']}};
  const ur = reqBody.rName ? {userRole: reqBody.rName} : {userRole: {$ne: 'Super Admin'}};
  const ursObj = tData.ut === 'Management' ? {urSeq: {$gt: tData.urs}} : (tData.ut === 'Employee' ? {pReports: tData.iss} : {});
  const status = reqBody?.statusData && reqBody?.statusData?.length ? { uStatus: { $in: reqBody.statusData } } : {};
  const tmObj = tData?.ots?.length ? {pTeamIDs: {$in: tData.ots}} : {};

  const query = {
    b2b: tData.b2b, ...orgObj,
    ...usObj, ...status,
    ...ut, ...ur, ...ursObj,
    ...tmObj,
    delFlag: false,
    $or: [
      { 'name': { $regex: searchStr, $options: 'i' } },
      { 'mobNum': { $regex: searchStr, $options: 'i' } },
      { 'emID': { $regex: searchStr, $options: 'i' } },
      { 'refUID': { $regex: searchStr, $options: 'i' } },
      { 'mpType': { $regex: searchStr, $options: 'i' } },
      { 'uStatus': { $regex: searchStr, $options: 'i' } }
    ]
  };

  var countQuery = [
    {$match: {delFlag: false, b2b: tData.b2b, ...orgObj, ...ut, ...ur, ...ursObj, ...tmObj}},
    {$group: {_id: '$uStatus', count: {$sum: 1}}}
  ];
  const sort = { cDtStr: -1 };
  return { query, sort, countQuery };
}

const userView = (_id, tData) => {
  const orgObj = (tData.ut !== 'App' && tData.ut !== 'Tech' && tData.ur !== 'Super Admin') ? {org: tData.org} : {};
  return { _id, delFlag: false, b2b: tData.b2b, ...orgObj };
}

const setUserUpdateObj = (req, reqBody, tData) => {
  const file = req.file; const _id = req.params.recordid;
  const iObj = file?.filename ? setIconObj(file) : !reqBody.iconPath ? { pIcon: '', piPath: '', piActualName: '' } : {};
  const updateObj = setUserUpdateData(reqBody, iObj, tData);
  const orgObj = (tData.ut !== 'App' && tData.ut !== 'Tech' && tData.ur !== 'Super Admin') ? {org: tData.org} : {};
  const query = { _id, delFlag: false, b2b: tData.b2b, ...orgObj };
  return { query, updateObj };
}

const postB2BUserInviteCrt = (reqBody, tData) => {
  const setData = setInviteData(reqBody, tData);
  const data = new B2BUsers(setData);
  return data;
}

const userSsCrt = (deviceInfo, acTknGen, res) => {
  const setUserSc = setSecData(deviceInfo, res, acTknGen);
  const setData = new B2BUsersSsns(setUserSc);
  return setData;
}

const b2bEuSsnCreate = (usrObj, atoken, devInfo) => {
  const ssnObj = setSecData( devInfo, usrObj, atoken,);
  const ssnData = new B2BUsersSsns(ssnObj);
  const ssncData = new B2BUsersSsnsClsd(ssnObj);
  return { ssnData, ssncData };
}

const postB2BUserStatusUpdate = (_id, reqBody, tData) => {
  const curUtc = cs.currUTCObj();
  const orgObj = (tData.ut !== 'App' && tData.ut !== 'Tech' && tData.ur !== 'Super Admin') ? {org: tData.org} : {};
  const query = { _id, delFlag: false, b2b: tData.b2b, ...orgObj };

  const updateObj = {
    uStatus: reqBody.status,

    uuType: user,
    uUser: tData.iss,
    uuName: tData.fn + ' ' + tData.ln,
    uDate: curUtc.currUTCDtTm,
    uDtStr: curUtc.currUTCDtTmStr,
  };

  return {query, updateObj};
}

const putB2BUserDelete = (reqBody, _id, tData) => {
  const curUtc = cs.currUTCObj();
  const delDtTm = moment.utc().format('YYYYMMDDHHmmss');
  const orgObj = (tData.ut !== 'App' && tData.ut !== 'Tech' && tData.ur !== 'Super Admin') ? {org: tData.org} : {};
  const query = { _id, delFlag: false, b2b: tData.b2b, ...orgObj };
  const ssnQry = {uid: _id};

  const deleteObj = {
    myPrimary: reqBody.myPrimary + '_DEL_' + delDtTm,
    refUID: reqBody.userId + '_DEL_' + delDtTm,

    delFlag: true,
    uuType: user,
    uUser: tData.iss,
    uuName: tData.fn + ' ' + tData.ln,
    uDate: curUtc.currUTCDtTm,
    uDtStr: curUtc.currUTCDtTmStr,
  };

  return {query, deleteObj, ssnQry};
}

const findEmailId = (emID, tData) => {
  return {delFlag: false, b2bCode: tData.bc, myPrimary: tData.bc+':'+emID};
}

const getSsnDataByUser = (reqBody) => {
  return { uid: reqBody._id };
}

const putB2BUserPwsdChange = (_id, passObj, tData) => {
  const orgObj = (tData.ut !== 'App' && tData.ut !== 'Tech' && tData.ur !== 'Super Admin') ? {org: tData.org} : {};
  const query = { _id, delFlag: false, b2b: tData.b2b, ...orgObj };
  const updateObj = editB2BUserPassWordChange(passObj, tData);
  return { query, updateObj };
}

const userViewData = (_id) => {
  const query = {_id, delFlag: false};
  const project = { userRole: 1, name: 1 };
  return {query, project};
}

const getB2BUserData = (_id) => {
  return {query: {_id, delFlag: false}, kysObj: {emID: 1, fName: 1, lName: 1, name: 1}};
}

const rUsrListQry = (reqBody, tData) => {
  const id = reqBody.usrID ? {_id: {$nin: [reqBody.usrID]}} : {};
  const orgObj = (tData.ut !== 'App' && tData.ut !== 'Tech' && tData.ur !== 'Super Admin') ? {org: tData.org} : {org: reqBody.org};
  // const pTeamObj = reqBody.pTeamIDs?.length > 0 ? {$or: [{pTeamIDs: {$in: reqBody.pTeamIDs}, urSeq: {$lte: reqBody.urSeq}}]} : {urSeq: {$lte: reqBody.urSeq}};
  const utObj = reqBody.userType == 'Employee' ? {$or: [{pTeamIDs: {$in: reqBody.pTeamIDs}, urSeq: {$lt: reqBody.urSeq}}, {userType: 'Management', urSeq: {$lt: reqBody.urSeq}}]} : {userType: reqBody.userType, urSeq: {$lt: reqBody.urSeq}};
  return {delFlag: false, b2b: tData.b2b, ...orgObj, uStatus: 'Active', userRole: {$ne: 'Super Admin'}, ...utObj, ...id};
}

const totalListQuery = (reqBody, tData) => {
  const userType = reqBody?.userType?.length ? {userType: {$in: reqBody.userType}} : {userType: {$nin: ['App', 'Tech']}};
  const userRole = reqBody?.userRole?.length ? {userRole: {$in: reqBody.userRole}} : {userRole: {$ne: 'Super Admin'}};
  const pReports = reqBody?.pReports?.length ? {pReports: {$in: reqBody.pReports}} : {};
  const teams = reqBody?.teams?.length ? {pTeamIDs: {$in: reqBody.teams}} : {};
  const org = reqBody.orgId ? {org: reqBody.orgId} : {org: tData.org || tData.b2b};
  const query = {delFlag: false, b2b: tData.b2b, ...org, uStatus: 'Active', ...userRole, ...userType, ...pReports, ...teams};
  const project = { userRole: 1, name: 1, refUID: 1, fName: 1, lName:1, myPrimary: 1, pReports: 1,  mobCcNum: 1, emID: 1, userType: 1, reports: 1, teams: 1, tNames: 1, pTeamIDs: 1, rprtNames: 1, descCcNum: 1, descExtnsn: 1 };
  return { query, project };
}

const roleUserQry = (userRole, tData) => {
  return {delFlag: false, userRole, b2b: tData.b2b};
}

const getRegUsrData = (_id) => { return {_id} };

const regUsrUpdateData = (_id, reqBody) => {
  const curUtc = cs.currUTCObj();
  const genSalt = cs.genSalt(config.mySaltLen);
  const pswObj = cs.encryptStr(reqBody.password, genSalt);

  const query = {_id, delFlag: false };
  const updateObj = {
    name: reqBody.name,
    sName: reqBody.sName || '',
    fName: reqBody.fName,
    lName: reqBody.lName,
    refUID: reqBody.refUID,

    logPswd: pswObj.strHash,
    logPswdLav: pswObj.salt,

    mobCc: reqBody.mobCc,
    mobNum: reqBody.mobNum,
    mobCcNum: reqBody.mobCcNum,

    dob: reqBody.dob,
    dobStr: reqBody.dobStr,
    gender: reqBody.gender,
    uStatus: reqBody.uStatus,

    altMobCc: reqBody.altMobCc || '',
    altMobNum: reqBody.altMobNum || '',
    altMobCcNum: reqBody.altMobCcNum || '',
    altEmID: reqBody.altEmID || '',
    wrkUrls: reqBody.wrkUrls || [],

    expYear: reqBody.years,
    expMonth: reqBody.months,
    exp: (reqBody.years * 12) + reqBody.months,
    descCc: reqBody.descNumCode,
    descNum: reqBody.descNum,
    descCcNum: reqBody.descCcNum,
    descExtnsn: reqBody.extnsn,
    descLoc: reqBody.descLoc,
    joinDt: reqBody.joinDte,
    joinDtStr: reqBody.joinDtStr,

    uuType: user,
    uUser: _id,
    uuName: reqBody.name,
    uDate: curUtc.currUTCDtTm,
    uDtStr: curUtc.currUTCDtTmStr,  
  };
  return {query, updateObj};
}

const usrSecDelete = (uid) => {
 return {uid, delFlag: false};
}

const userTeamQry = (id, tData) => ({delFlag: false, b2b: tData.b2b, pTeamIDs: {$in: id}});

const prfUsrUpdate = (reqBody, tData) => {
  const curUtc = cs.currUTCObj();
  const query = { 'reports._id': reqBody._id, delFlag: false, b2b: tData.b2b };
  const updateObj = {$set: {
    'reports.$.rprtName': reqBody.name,

    uuType: user,
    uUser: tData.iss,
    uuName: tData.fn + ' ' + tData.ln,
    uDate: curUtc.currUTCDtTm,
    uDtStr: curUtc.currUTCDtTmStr
  }};

  return { query, updateObj };

}

module.exports = {
  userCreateObj, getB2bUsrsList, userView, setUserUpdateObj, postB2BUserInviteCrt, userSsCrt, b2bEuSsnCreate, postB2BUserStatusUpdate, putB2BUserDelete, findEmailId,
  getSsnDataByUser, putB2BUserPwsdChange, userViewData, getB2BUserData, rUsrListQry, totalListQuery, roleUserQry, getRegUsrData, regUsrUpdateData, usrSecDelete,
  userTeamQry, prfUsrUpdate
};

const setIconObj = (file) => {
  const currNum = cs.getCurrNum();
  const pIcon = currNum + '_' + file.filename.replace(/\s/g, '-');
  const piPath = file.destination + '/' + pIcon;
  fs.renameSync(file.path, piPath);
  return { pIcon, piPath: config.apiHost + piPath, piActualName: file.filename };
}

const setUserData = (reqBody, pswObj, iObj, tData) => {
  const curUtc = cs.currUTCObj();
  const cCode = reqBody.countryCode ? reqBody.countryCode : '';
  const sCode = reqBody.stateCode ? reqBody.stateCode : '';

  return {
    _id: uuidv4(),

    idSeq: {
      seq: cCode + sCode + curUtc.currUTCYear + curUtc.currUTCMnt + curUtc.currUTCDay,
      cCode, sCode,
      year: curUtc.currUTCYear,
      month: curUtc.currUTCMnt,
      day: curUtc.currUTCDay
    },

    b2b: tData.b2b,
    b2bName: tData.bn,
    b2bCode: tData.bc,

    org: reqBody?.org ? reqBody.org : tData.org || '',
    orgName: reqBody?.orgName ? reqBody.orgName : tData.on || '',
    orgCode: reqBody?.orgCode ? reqBody.orgCode : tData.oc || '',
    orgs: reqBody?.org ? [reqBody.org] : (tData.org ? [tData.org] : []),
    obId: reqBody.obId || '',
    obName: reqBody.obName || '',
    obCode: reqBody.obCode || '',
    obIds: reqBody.obId ? [reqBody.obId] : [],
    teams: reqBody.teams || [],
    tNames: reqBody.tNames || '',
    pTeamIDs: reqBody.pTeamIDs || [],

    reports: reqBody.reports || [],
    pReports: reqBody.pReports || [],
    rprtNames: reqBody.rprtNames || '',

    name: reqBody.name,
    sName: reqBody.sName || '',
    fName: reqBody.fName,
    lName: reqBody.lName,
    mobCc: reqBody.mobCc || '',
    mobNum: reqBody.mobNum || '',
    mobCcNum: reqBody.mobCcNum || '',
    emID: reqBody.emID,
    refUID: tData.bc + ':' + reqBody.refUID,
    myPrimary: tData.bc + ':' + reqBody.emID,
    mpType,
    mpVerifyFlag: true,
    altMobCc: reqBody.altMobCc || '',
    altMobNum: reqBody.altMobNum || '',
    altMobCcNum: reqBody.altMobCcNum || '',
    altEmID: reqBody.altEmID || '',
    dob: reqBody.dob || '',
    dobStr: reqBody.dobStr || '',
    gender: reqBody.gender || '',

    uStatus: reqBody.uStatus,
    userType: reqBody.userType || userType,
    urID: reqBody.urID,
    userRole: reqBody.userRole,
    urSeq: reqBody.urSeq,

    wrkUrls: reqBody.wrkUrls || [],

    logPswd: pswObj.strHash,
    logPswdLav: pswObj.salt,

    ...iObj,

    expYear: reqBody.years || 0,
    expMonth: reqBody.months || 0,
    exp: (reqBody.months * 12) + reqBody.years || 0,
    descCc: reqBody.descNumCode || '',
    descNum: reqBody.descNum || '',
    descCcNum: reqBody.descCcNum || '',
    descExtnsn: reqBody.extnsn || '',
    descLoc: reqBody.descLoc || '',
    joinDt: reqBody.joinDte || '',
    joinDtStr: reqBody.joinDtStr || '',

    cuType: user,
    cUser: tData.iss,
    cuName: tData.fn + ' ' + tData.ln,
    cDate: curUtc.currUTCDtTm,
    cDtStr: curUtc.currUTCDtTmStr,
    uuType: user,
    uUser: tData.iss,
    uuName: tData.fn + ' ' + tData.ln,
    uDate: curUtc.currUTCDtTm,
    uDtStr: curUtc.currUTCDtTmStr,
  };
}


const setUserUpdateData = (reqBody, iObj, tData) => {
  const curUtc = cs.currUTCObj();
  const cCode = reqBody.countryCode ? reqBody.countryCode : 'IND';
  const sCode = reqBody.stateCode ? reqBody.stateCode : 'TS';

  return {
    idSeq: {
      seq: cCode + sCode + curUtc.currUTCYear + curUtc.currUTCMnt + curUtc.currUTCDay,
      cCode,
      sCode,
      year: curUtc.currUTCYear,
      month: curUtc.currUTCMnt,
      day: curUtc.currUTCDay
    },

    obId: reqBody.obId || '',
    obName: reqBody.obName || '',
    obCode: reqBody.obCode || '',
    obIds: reqBody.obId ? [reqBody.obId] : [],
    teams: reqBody.teams || [],
    tNames: reqBody.tNames || '',
    pTeamIDs: reqBody.pTeamIDs || [],

    reports: reqBody.reports || [],
    pReports: reqBody.pReports || [],
    rprtNames: reqBody.rprtNames || '',

    name: reqBody.name,
    sName: reqBody.sName,
    fName: reqBody.fName,
    lName: reqBody.lName,
    mobCc: reqBody.mobCc,
    mobNum: reqBody.mobNum,
    mobCcNum: reqBody.mobCcNum,
    emID: reqBody.emID,
    refUID: tData.bc + ':' + reqBody.refUID,
    myPrimary: tData.bc + ':' + reqBody.emID,

    altMobCc: reqBody.altMobCc,
    altMobNum: reqBody.altMobNum,
    altMobCcNum: reqBody.altMobCcNum,
    altEmID: reqBody.altEmID,
    dob: reqBody.dob,
    dobStr: reqBody.dobStr,
    gender: reqBody.gender,
  
    // hNum: reqBody.hNum,
    // area: reqBody.area,
    // aLocality: reqBody.aLocality,
    // zip: reqBody.zip,
    // state: reqBody.state,
    // sCode: reqBody.sCode,
    // city: reqBody.city,
    // cityCode: reqBody.cityCode,
    // country: reqBody.country,
    // cCode: reqBody.cCode, 
  
    // ...iObj, 
    // plusCode: reqBody.plusCode,
    // geocoordinates: reqBody.geocoordinates,
  
    uStatus: reqBody.uStatus,
    userType: reqBody.userType || userType,
    urID: reqBody.urID,
    userRole: reqBody.userRole,
    urSeq: reqBody.urSeq,
    wrkUrls: reqBody.wrkUrls || [],

    expYear: reqBody.years,
    expMonth: reqBody.months,
    exp: (reqBody.years * 12) + reqBody.months,
    descCc: reqBody.descNumCode,
    descNum: reqBody.descNum,
    descCcNum: reqBody.descCcNum,
    descExtnsn: reqBody.extnsn,
    descLoc: reqBody.descLoc,
    joinDt: reqBody.joinDte,
    joinDtStr: reqBody.joinDtStr,
  
    uuType: user,
    uUser: tData.iss,
    uuName: tData.fn + ' ' + tData.ln,
    uDate: curUtc.currUTCDtTm,
    uDtStr: curUtc.currUTCDtTmStr,
  }
}

const setInviteData = (reqBody, tData) => {
  const curUtc = cs.currUTCObj();
  const cCode = reqBody.countryCode ? reqBody.countryCode : '';
  const sCode = reqBody.stateCode ? reqBody.stateCode : '';
  return {
    _id: uuidv4(),
    idSeq: {
      seq: cCode + sCode + curUtc.currUTCYear + curUtc.currUTCMnt + curUtc.currUTCDay,
      cCode, sCode,
      year: curUtc.currUTCYear,
      month: curUtc.currUTCMnt,
      day: curUtc.currUTCDay
    },

    b2b: tData.b2b,
    b2bName: tData.bn,
    b2bCode: tData.bc,

    org: reqBody?.org ? reqBody.org : tData.org || '',
    orgName: reqBody?.orgName ? reqBody.orgName : tData.on || '',
    orgCode: reqBody?.orgCode ? reqBody.orgCode : tData.oc || '',
    orgs: reqBody?.org ? [reqBody.org] : (tData.org ? [tData.org] : []),
    obId: reqBody.obId || '',
    obName: reqBody.obName || '',
    obCode: reqBody.obCode || '',
    obIds: reqBody.obId ? [reqBody.obId] : [],
    teams: reqBody.teams || [],
    tNames: reqBody.tNames || '',
    pTeamIDs: reqBody.pTeamIDs || [],
  
    invtd: tData.iss,
    iuName: tData.fn + ' ' + tData.ln,
    iuPrimary: tData.mp,
    
    reports: reqBody.reports || [],
    rprtNames: reqBody.rprtNames || '',
    pReports: reqBody.pReports || [],

    name: reqBody.fName + ' ' + reqBody.lName,
    fName: reqBody.fName,
    lName: reqBody.lName,

    emID: reqBody.emID,
    refUID: tData.bc + ':' + reqBody.emID,
    myPrimary: tData.bc + ':' + reqBody.emID,
    mpType: 'Email',

    uStatus: 'Open',
    userRole: reqBody.userRole,
    userType: reqBody.userType,

    urID: reqBody.urID,
    urSeq: reqBody.urSeq,

    cuType: user,
    cUser: tData.iss,
    cuName: tData.fn + ' ' + tData.ln,
    cDate: curUtc.currUTCDtTm,
    cDtStr: curUtc.currUTCDtTmStr,
    uuType: user,
    uUser: tData.iss,
    uuName: tData.fn + ' ' + tData.ln,
    uDate: curUtc.currUTCDtTm,
    uDtStr: curUtc.currUTCDtTmStr,
  };
}

const setSecData = (devInfo, res, atoken) => {
  return {
    _id: atoken,
    uid: res._id,
    atoken,
    atStatus: res.uStatus, 

    at: 'Web App',
    dt: devInfo.deviceType,
    dos: devInfo.osName,
    duId: devInfo.duId || '',
    ma: devInfo.ma || '',
    ipa: devInfo.ip,
    ipv: 'ipV4',
    bn: devInfo.browserName,
    bv: devInfo.browserVersion,
    ua: devInfo.ua,
    ip: devInfo,

    delFlag: res.delFlag,
    cuType: res.cuType,
    cUser: res.cUser,
    cuName: res.cuName,
    cDate: res.cDate,
    cDtStr: res.cDtStr,
    uuType: res.uuType,
    uUser: res.uUser,
    uuName: res.uuName,
    uDate: res.uDate,
    uDtStr: res.uDtStr
  };
}

const editB2BUserPassWordChange = (logPswdObj, tData) => {
  const curUtc = cs.currUTCObj();
  return {
    logPswd: logPswdObj.strHash,
    logPswdLav: logPswdObj.salt,

    uuType: user,
    uUser: tData.iss,
    uuName: tData.fn + ' ' + tData.ln,
    uDate: curUtc.currUTCDtTm,
    uDtStr: curUtc.currUTCDtTmStr,
  };
}
