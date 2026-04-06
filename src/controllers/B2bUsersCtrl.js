/**
 * Copyright (C) SkillworksIT Solutions Pvt Ltd - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skillworks IT <contact@skillworksit.com>, Aug 2024
 */

var fs = require('fs');
var multer = require('multer');

const buCv = require('./apiVldns/B2bUsersCtrlVldns');
const buSrvc = require('../services/B2bUsersSrvc');
const util = require('../lib/util');
const tokens = require('../tokens');
const cs = require('../services/CommonSrvc');
const SetRes = require('../SetRes');

const apiServerStatus = (req, res) => {
  const resObj = SetRes.apiServerStatus();
  util.sendApiRes(res, resObj);
}

var storage = multer.diskStorage({
  destination: async (req, file, callback) => {
    const imgid = await getFolderId(req.params.imgid);
    var uplLoc = 'assets/files/' + imgid;
    if (!fs.existsSync(uplLoc)) {
      fs.mkdirSync(uplLoc);
    }
    callback(null, uplLoc);
  },

  filename: (req, file, callback) => {
    callback(null, file.originalname);
  }
});
var upload = multer({ storage }).single('iconFile');

const postB2BUserCreate = (req, res, next) => {
  upload(req, res, (err) => {
    const vds = buCv.userCreateVldn(req);
    if (vds.flag) {
      tokens.refreshToken(req.headers.ctpb2batoken, res, (tData) => {
        const tv = buCv.tokenVldn(tData);
        if (tv.flag) {
          buSrvc.postB2BUserCreate(req, tData.tokenData, (resObj) => {
            const apiRes = {...resObj, userObj: tData?.data};
            util.sendApiRes(res, apiRes);
          });
        } else {
          if (req.file) {
            const filesPath = [req.file];
            cs.dltFolder(filesPath);
          }
          util.sendApiRes(res, tv.result);
        }
      });
    } else {
      if (req.file) {
        const filesPath = [req.file];
        cs.dltFolder(filesPath);
      }
      util.sendApiRes(res, vds.result);
    }
  });
}

const getB2bUsrsList = (req, res) => {
  const vldRes = buCv.getB2bUsrsListVldn(req);
  if (vldRes.flag) {
    tokens.refreshToken(req.headers.ctpb2batoken, res, (tData) => {
      const tokenValid = buCv.tokenVldn(tData);
      if (tokenValid.flag) {
        buSrvc.getB2bUsrsList(req.body, tData.tokenData, (resObj) => { 
          const apiRes = {...resObj, userObj: tData?.data};
          util.sendApiRes(res, apiRes); 
        });
      } else util.sendApiRes(res, tokenValid.result);
    });
  } else util.sendApiRes(res, vldRes.result);
}

const getB2BUserView = (req, res) => {
  const vds = buCv.getUserViewVldn(req);
  if (vds.flag) {
    tokens.refreshToken(req.headers.ctpb2batoken, res, (tData) => {
      const tv = buCv.tokenVldn(tData);
      if (tv.flag) {
        buSrvc.getB2BUserView(req.params.recordid, tData.tokenData, (resObj) => {
          const apiRes = {...resObj, userObj: tData?.data};
          util.sendApiRes(res, apiRes);
        });
      } else util.sendApiRes(res, tv.result);

    });
  } else util.sendApiRes(res, vds.result);
}

const putB2BUserUpdate = (req, res) => {
  upload(req, res, (err) => {
    const vds = buCv.userUpdateVldn(req);
    if (vds.flag) {
      tokens.refreshToken(req.headers.ctpb2batoken, res, (tData) => {
        const tv = buCv.tokenVldn(tData);
        if (tv.flag) {
          buSrvc.putB2BUserUpdate(req, tData, (resObj) => {
            const apiRes = {...resObj, userObj: tData?.data};
            util.sendApiRes(res, apiRes);
          });
        } else {
          if (req.file) {
            const filesPath = [req.file];
            cs.dltFolder(filesPath);
          }
          util.sendApiRes(res, tv.result);
        }
      });
    } else {
      if (req.file) {
        const filesPath = [req.file];
        cs.dltFolder(filesPath);
      }
      util.sendApiRes(res, vds.result);
    }
  });
}
const postB2BUserInvite = (req, res) => {
  const vldRes = buCv.postB2BUserCtrValdn(req);
  if (vldRes.flag) {
    const deviceInfo = JSON.parse(req.headers.ctpb2bua);
    if(deviceInfo?.ip) {
      tokens.refreshToken(req.headers.ctpb2batoken, res, tData => {   
        const tokenValid = buCv.tokenVldn(tData);
        if (tokenValid.flag) {
          buSrvc.postB2BUserInvite(deviceInfo, req.body, tData.tokenData, (resObj) => {
            const apiRes = {...resObj, userObj: tData?.data};
            util.sendApiRes(res, apiRes);
          });
        } else util.sendApiRes(res, tokenValid.result);
      });
    } else {
      const result = SetRes.headersRequired();
      util.sendApiRes(res, result);
    }
  } else util.sendApiRes(res, vldRes.result);
}

const postB2BUserStatusUpdate = (req, res) => {
  const vldRes = buCv.postB2BUserStatusValdn(req);
  if (vldRes.flag) {
    tokens.refreshToken(req.headers.ctpb2batoken, res, tData => {   
      const tokenValid = buCv.tokenVldn(tData);
      if (tokenValid.flag) {
        buSrvc.postB2BUserStatusUpdate(req.params.recordid, req.body, tData.tokenData, (resObj) => {
          const apiRes = {...resObj, userObj: tData?.data};
          util.sendApiRes(res, apiRes);
        });
      } else util.sendApiRes(res, tokenValid.result);
    });
  } else util.sendApiRes(res, vldRes.result);
}

const putB2BUserDelete = (req, res) => {
  const vldRes = buCv.putB2BUserDelete(req);
  if (vldRes.flag) {
    tokens.refreshToken(req.headers.ctpb2batoken, res, tData => {   
      const tokenValid = buCv.tokenVldn(tData);
      if (tokenValid.flag) {
        buSrvc.putB2BUserDelete(req.body, req.params.recordid, tData.tokenData, (resObj) => {
          const apiRes = {...resObj, userObj: tData?.data};
          util.sendApiRes(res, apiRes);
        });
      } else util.sendApiRes(res, tokenValid.result);
    });
  } else util.sendApiRes(res, vldRes.result);
}

const putB2BUserPwsdChange = (req, res) => {
  const vldRes = buCv.getUserViewVldn(req);
  if (vldRes.flag) {
    tokens.refreshToken(req.headers.ctpb2batoken, res, tData => {
      const tokenValid = buCv.tokenVldn(tData);
      if (tokenValid.flag) {
        buSrvc.putB2BUserPwsdChange(req.params.recordid, req.body, tData.tokenData, (resObj) => { 
          const apiRes = {...resObj, userObj: tData?.data};
          util.sendApiRes(res, apiRes);
        });
      } else util.sendApiRes(res, tokenValid.result);
    });
  } else util.sendApiRes(res, vldRes.result);
}

const getB2BUserViewForCndte = (req, res) => {
  if (req.params.recordid) {
    buSrvc.getB2BUserViewForCndte(req.params.recordid, (resObj) => { util.sendApiRes(res, resObj) });
  } else util.sendApiRes(res, SetRes.mandatory());
}

const getB2BUserData = (req, res) => {
  if (req.params.id) {
    buSrvc.getB2BUserData(req.params.id, (resObj) => { util.sendApiRes(res, resObj) });
  } else util.sendApiRes(res, SetRes.mandatory());
}

const getB2bUsrsReportList = (req, res) => {
  const vldRes = buCv.usrsReportListVldn(req);
  if (vldRes.flag) {
    tokens.refreshToken(req.headers.ctpb2batoken, res, (tData) => {
      const tokenValid = buCv.tokenVldn(tData);
      if (tokenValid.flag) {
        buSrvc.getB2bUsrsReportList(req.body, tData.tokenData, (resObj) => { 
          const apiRes = {...resObj, userObj: tData?.data};
          util.sendApiRes(res, apiRes); 
        });
      } else util.sendApiRes(res, tokenValid.result);
    });
  } else util.sendApiRes(res, vldRes.result);
}

const getB2bUsrsTotalList = (req, res) => {
  if (req.headers.ctpb2batoken) {
    tokens.refreshToken(req.headers.ctpb2batoken, res, (tData) => {
      const tokenValid = buCv.tokenVldn(tData);
      if (tokenValid.flag) {
        buSrvc.getB2bUsrsTotalList(req.body, tData.tokenData, (resObj) => {
          const apiRes = {...resObj, userObj: tData?.data};
          util.sendApiRes(res, apiRes); 
        });
      } else util.sendApiRes(res, tokenValid.result);
    });
  } else util.sendApiRes(res, SetRes.mandatory());
}

const getB2bRoleUsr = (req, res) => {
  const vds = buCv.userRoleVldn(req);
  if (vds.flag) {
    tokens.refreshToken(req.headers.ctpb2batoken, res, (tData) => {
      const tokenValid = buCv.tokenVldn(tData);
      if (tokenValid.flag) {
        buSrvc.getB2bRoleUsr(req.body, tData.tokenData, (resObj) => {
          const apiRes = {...resObj, userObj: tData?.data};
          util.sendApiRes(res, apiRes); 
        });
      } else util.sendApiRes(res, tokenValid.result);
    });
  } else util.sendApiRes(res, vds.result);
}

const getB2BRegisterUserData = (req, res) => {
  if(req.params.id){
    buSrvc.getRegUsrData(req.params.id, (resObj) => {
      util.sendApiRes(res, resObj); 
    });
  } else util.sendApiRes(res, SetRes.mandatory());
}

const putB2BRegisterUserUpdate = (req, res) => {  
  const vldRes = buCv.putB2BRegisterUserUpdate(req);
  if (vldRes.flag) {
    buSrvc.putB2BRegisterUserUpdate(req.params.recordId, req.params.ssnId, req.body, (resObj) => {
      util.sendApiRes(res, resObj);
    });
  } else util.sendApiRes(res, vldRes.result);
}

const getB2BUserTeam = (req, res) => {
  const vds = buCv.userTeamVldn(req);
  if (vds.flag) {
    tokens.refreshToken(req.headers.ctpb2batoken, res, (tData) => {
      const tokenValid = buCv.tokenVldn(tData);
      if (tokenValid.flag) {
        buSrvc.getB2BUserTeam(req.params.id, tData.tokenData, (resObj) => {
          const apiRes = {...resObj, userObj: tData?.data};
          util.sendApiRes(res, apiRes); 
        });
      } else util.sendApiRes(res, tokenValid.result);
    });
  } else util.sendApiRes(res, vds.result);
}

const putB2BProfileUserUpdate = (req, res) => { 
  const vds = buCv.userProfileUpdateVldn(req);  
  if (vds.flag) {
    tokens.refreshToken(req.headers.ctpb2batoken, res, (tData) => {
      const tokenValid = buCv.tokenVldn(tData);
      if (tokenValid.flag) {
        buSrvc.putB2BProfileUserUpdate(req.body, tData.tokenData, (resObj) => {
          const apiRes = {...resObj, userObj: tData?.data};
          util.sendApiRes(res, apiRes); 
        });
      } else util.sendApiRes(res, tokenValid.result);
    });
  } else util.sendApiRes(res, vds.result);
}

module.exports = {
  apiServerStatus, postB2BUserCreate, getB2bUsrsList, getB2BUserView, putB2BUserUpdate, postB2BUserInvite, postB2BUserStatusUpdate, putB2BUserDelete,
  putB2BUserPwsdChange, getB2BUserViewForCndte, getB2BUserData, getB2bUsrsReportList, getB2bUsrsTotalList, getB2bRoleUsr, getB2BRegisterUserData, putB2BRegisterUserUpdate,
  getB2BUserTeam, putB2BProfileUserUpdate
};

const getFolderId = async (imgid) => {
  if (imgid) {
    return imgid;
  } else {
    const currNum = cs.getCurrNum();
    return currNum;
  }
}