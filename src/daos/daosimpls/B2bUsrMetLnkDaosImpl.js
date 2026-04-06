/**
 * Copyright (C) SkillworksIT Solutions Pvt Ltd - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skillworks IT <contact@skillworksit.com>, Aug 2024
 */

var { v4: uuidv4 } = require('uuid');

const cs = require('../../services/CommonSrvc');
const { user } = require('../../consts/B2bUsersConsts.json');
const B2BUsersMeetings = require('../../schemas/B2BUsersMeetings');

const usrMetLnkCreate = (reqBody, tData) => {
  const setData = setUsrMetLnkCreate(reqBody, tData);
  const data = new B2BUsersMeetings(setData);
  return data;
}

const meetUsrLinkList = (tData) => {
  return { delFlag: false, b2b: tData.b2b, org: tData.org, user: tData.iss };
}

const metLinkView = (_id, tData) => {
  return { _id, delFlag: false, b2b: tData.b2b, org: tData.org, user: tData.iss };
}

const meetLinkUpdate = (reqBody, tData) => {
  const curUtc = cs.currUTCObj();

  return {
    mProvider: reqBody.mProvider,
    mTitle: reqBody.mTitle,
    mLink: reqBody.mLink,
    mSeq: reqBody.mSeq,
    mUserID: reqBody.mUserID,
    mPassword: reqBody.mPassword,
    mNotes: reqBody.mNotes,

    uuType: user,
    uUser: tData.iss,
    uuName: tData.fn + ' ' + tData.ln,
    uDate: curUtc.currUTCDtTm,
    uDtStr: curUtc.currUTCDtTmStr
  };
}

module.exports = {
  usrMetLnkCreate, meetUsrLinkList, metLinkView, meetLinkUpdate
};

const setUsrMetLnkCreate = (reqBody, tData) => {
  const curUtc = cs.currUTCObj();
  return {
    _id: uuidv4(),

    user: tData.iss,
    uName: tData.fn,
    uRefID: tData.uid,
    uPrimary: tData.mp,
    userRole: tData.ur,
    urSeq: tData.urs || 1,

    b2b: tData.b2b,
    b2bName: tData.bn,
    b2bCode: tData.bc,

    org: tData.org,
    orgName: tData.on,
    orgCode: tData.oc,
    orgs: [tData.org],
    obId: reqBody.obId || '',
    obName: reqBody.obName || '',
    obCode: reqBody.obCode || '',
    obIds: reqBody.obIds || [],
    teams: reqBody.teams || [],
    pTeamIDs: reqBody.pTeamIDs || [],

    mProvider: reqBody.mProvider,
    mTitle: reqBody.mTitle,
    mLink: reqBody.mLink,
    mSeq: reqBody.mSeq,
    mUserID: reqBody.mUserID || '',
    mPassword: reqBody.mPassword || '',
    mNotes: reqBody.mNotes || '',
    mStatus: reqBody.mStatus,

    cuType: user,
    cUser: tData.iss,
    cuName: tData.fn + ' ' + tData.ln,
    cDate: curUtc.currUTCDtTm,
    cDtStr: curUtc.currUTCDtTmStr,
    uuType: user,
    uUser: tData.iss,
    uuName: tData.fn + ' ' + tData.ln,
    uDate: curUtc.currUTCDtTm,
    uDtStr: curUtc.currUTCDtTmStr
  };
}