/**
 * Copyright (C) SkillworksIT Solutions Pvt Ltd - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skillworks IT <contact@skillworksit.com>, Aug 2024
 */

const buCtrl = require('../controllers/B2bMetLnksCtrl');

module.exports.controller = (app) => {

  app.post('/ctpb2b/v1/user/meetings/link/create', buCtrl.postB2BUsrMetLnkCreate);
  app.get('/ctpb2b/v1/user/meetings/link/list', buCtrl.getB2bUsrsMeetingList);
  app.get('/ctpb2b/v1/user/meetings/link/view/:recordid', buCtrl.getB2bUsrsMeetingView);
  app.put('/ctpb2b/v1/user/meetings/link/update/:recordid', buCtrl.putB2bUsrsMeetingUpdate);
  app.delete('/ctpb2b/v1/user/meetings/link/delete/:recordid', buCtrl.putB2bUsrsMeetingDelete);

};
