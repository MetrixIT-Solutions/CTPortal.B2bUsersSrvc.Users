/**
 * Copyright (C) SkillworksIT Solutions Pvt Ltd - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skillworks IT <contact@skillworksit.com>, Aug 2024
 */

const buCtrl = require('../controllers/B2bUsersCtrl');

module.exports.controller = (app) => {

  app.get('/', buCtrl.apiServerStatus);
  
  app.post('/ctpb2b/v1/user/create', buCtrl.postB2BUserCreate);
  app.post('/ctpb2b/v1/users/list', buCtrl.getB2bUsrsList);
  app.get('/ctpb2b/v1/user/:recordid/view', buCtrl.getB2BUserView);
  app.put('/ctpb2b/v1/user/:recordid/:imgid/update', buCtrl.putB2BUserUpdate);
  app.post('/ctpb2b/v1/user/invite/create', buCtrl.postB2BUserInvite);
  app.put('/ctpb2b/v1/user/status/update/:recordid', buCtrl.postB2BUserStatusUpdate);
  app.delete('/ctpb2b/v1/user/delete/:recordid', buCtrl.putB2BUserDelete);
  app.put('/ctpb2b/v1/user/password/update/:recordid', buCtrl.putB2BUserPwsdChange);
  app.get('/ctpb2b/v1/user/view/:recordid', buCtrl.getB2BUserViewForCndte);
  app.get('/ctpb2b/v1/user/wot/data/:id', buCtrl.getB2BUserData);
  app.post('/ctpb2b/v1/users/report/list', buCtrl.getB2bUsrsReportList);
  app.post('/ctpb2b/v1/users/total/list', buCtrl.getB2bUsrsTotalList);
  app.post('/ctpb2b/v1/users/byrole', buCtrl.getB2bRoleUsr);
  app.get('/ctpb2b/v1/user/register/data/:id', buCtrl.getB2BRegisterUserData);
  app.put('/ctpb2b/v1/user/register/data/update/:recordId/:ssnId', buCtrl.putB2BRegisterUserUpdate);
  app.get('/ctpb2b/v1/user/team/:id', buCtrl.getB2BUserTeam);

  app.put('/ctpb2b/v1/profile/user/update', buCtrl.putB2BProfileUserUpdate);

};
