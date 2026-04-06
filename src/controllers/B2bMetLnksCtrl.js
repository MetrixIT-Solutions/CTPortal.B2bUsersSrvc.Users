/**
 * Copyright (C) SkillworksIT Solutions Pvt Ltd - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skillworks IT <contact@skillworksit.com>, Aug 2024
 */

const buCv = require('../controllers/apiVldns/B2bUsrMetLnkCtrlVldns');
const buSrvc = require('../services/B2bUsrMetLnkSrvc');
const util = require('../lib/util');
const tokens = require('../tokens');

const postB2BUsrMetLnkCreate = (req, res) => {
  const vldRes = buCv.metLnkCtrVldn(req);
  if (vldRes.flag) {
    tokens.refreshToken(req.headers.ctpb2batoken, res, (tData) => {
      const tValid = buCv.tokenVldn(tData);
      if (tValid.flag) {
        buSrvc.usrMetLnkCreate(req.body, tData.tokenData, (resObj) => {
          const apiRes = { ...resObj, userObj: tData?.data };
          util.sendApiRes(res, apiRes);
        });
      } else util.sendApiRes(res, tValid.result);
    });
  } else util.sendApiRes(res, vldRes.result);
}

const getB2bUsrsMeetingList = (req, res) => {
  const vldRes = buCv.getB2bUsrsMetListVldn(req);
  if (vldRes.flag) {
    tokens.refreshToken(req.headers.ctpb2batoken, res, (tData) => {
      const tValid = buCv.tokenVldn(tData);
      if (tValid.flag) {
        buSrvc.getB2bUsrsMeetingList(tData.tokenData, (resObj) => {
          const apiRes = { ...resObj, userObj: tData?.data };
          util.sendApiRes(res, apiRes);
        });
      } else util.sendApiRes(res, tValid.result);
    });
  } else util.sendApiRes(res, vldRes.result);
}

const getB2bUsrsMeetingView = (req, res) => {
  const vldRes = buCv.getB2bUsrsMetViewVldn(req);
  if (vldRes.flag) {
    tokens.refreshToken(req.headers.ctpb2batoken, res, (tData) => {
      const tValid = buCv.tokenVldn(tData);
      if (tValid.flag) {
        buSrvc.getB2bUsrsMeetingView(req.params.recordid, tData.tokenData, (resObj) => {
          const apiRes = { ...resObj, userObj: tData?.data };
          util.sendApiRes(res, apiRes);
        });
      } else util.sendApiRes(res, tValid.result);
    });
  } else util.sendApiRes(res, vldRes.result);
}

const putB2bUsrsMeetingUpdate = (req, res) => {
  const vldRes = buCv.metLnkUpdateVldn(req);
  if (vldRes.flag) {
    tokens.refreshToken(req.headers.ctpb2batoken, res, (tData) => {
      const tValid = buCv.tokenVldn(tData);
      if (tValid.flag) {
        buSrvc.putB2bUsrsMeetingUpdate(req.body, req.params.recordid, tData.tokenData, (resObj) => {
          const apiRes = { ...resObj, userObj: tData?.data };
          util.sendApiRes(res, apiRes);
        });
      } else util.sendApiRes(res, tValid.result);
    });
  } else util.sendApiRes(res, vldRes.result);
}

const putB2bUsrsMeetingDelete = (req, res) => {
  const vldRes = buCv.getB2bUsrsMetViewVldn(req);
  if (vldRes.flag) {
    tokens.refreshToken(req.headers.ctpb2batoken, res, (tData) => {
      const tValid = buCv.tokenVldn(tData);
      if (tValid.flag) {
        buSrvc.putB2bUsrsMeetingDelete(req.params.recordid, tData.tokenData, (resObj) => {
          const apiRes = { ...resObj, userObj: tData?.data };
          util.sendApiRes(res, apiRes);
        });
      } else util.sendApiRes(res, tValid.result);
    });
  } else util.sendApiRes(res, vldRes.result);
}

module.exports = {
  postB2BUsrMetLnkCreate, getB2bUsrsMeetingList, getB2bUsrsMeetingView, putB2bUsrsMeetingUpdate, putB2bUsrsMeetingDelete
};
