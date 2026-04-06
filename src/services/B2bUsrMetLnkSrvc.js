/**
 * Copyright (C) SkillworksIT Solutions Pvt Ltd - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skillworks IT <contact@skillworksit.com>, Aug 2024
 */

const buDaoimpl = require('../daos/daosimpls/B2bUsrMetLnkDaosImpl');
const buDao = require('../daos/B2bUsrMetLnkDaos');

const usrMetLnkCreate = (reqBody, tData, callback) => {
  const setObj = buDaoimpl.usrMetLnkCreate(reqBody, tData);
  buDao.commonCreateFunc(setObj, callback);
}

const getB2bUsrsMeetingList = (tData, callback) => {
  const getData = buDaoimpl.meetUsrLinkList(tData);
  buDao.getB2bUsrsMeetingList(getData, callback);
}

const getB2bUsrsMeetingView = (id, tdata, callback) => {
  const query = buDaoimpl.metLinkView(id, tdata);
  buDao.getB2bUsrsMeetingView(query, callback);
}

const putB2bUsrsMeetingUpdate = (reqBody, id, tData, callback) => {
  const query = buDaoimpl.metLinkView(id, tData);
  const updateObj = buDaoimpl.meetLinkUpdate(reqBody, tData);
  buDao.b2bUsrsMeetingUpdate(query, updateObj, callback);
}

const putB2bUsrsMeetingDelete = (id, tdata, callback) => {
  const query = buDaoimpl.metLinkView(id, tdata);
  buDao.b2bUsrsMeetingDelete(query, callback);
}

module.exports = {
  usrMetLnkCreate, getB2bUsrsMeetingList, getB2bUsrsMeetingView, putB2bUsrsMeetingUpdate, putB2bUsrsMeetingDelete
};