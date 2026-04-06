/**
 * Copyright (C) SkillworksIT Solutions Pvt Ltd - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skillworks IT <contact@skillworksit.com>, Aug 2024
 */

const ntfcCtrl = require('../controllers/B2bEndUsersNotfcCtrl');

module.exports.controller = (app) => {

  app.post('/ctpb2b/v1/euser/notification/create', ntfcCtrl.postNotificationCreate);
  app.post('/ctpb2b/v1/euser/notifications/create', ntfcCtrl.postMltplNtfcsCreate);
  app.get('/ctpb2b/v1/euser/notification/list', ntfcCtrl.getNotificationList);
  app.put('/ctpb2b/v1/euser/notifications/update', ntfcCtrl.notificationsUpdate);

  app.put('/ctpb2b/v1/euser/notifications/clear', ntfcCtrl.notificationsMsgsClear);

};
