var val, animationStatus, isipad, mob, getcurrentwidth, isMac, pivotdimtime, heightdimtime, swiveldimtime, tiltdimtime;

// Describe this function...
function checkAnimStatus(val) {
  if (animationStatus == 'on') {
    return val;
  }
  if (animationStatus == 'off') {
    return 1;
  }
}

// Describe this function...
function Reset_Stand_off() {
  setTimeout(() =>{;
  scene.addSequenceWaitValue(1);
  scene.groupApplyState("ref_off",{"seq":true});

  scene.addSequenceWaitValue(1);
  scene.groupApplyState("gp_off",{"seq":true});

  scene.addSequenceWaitValue(1);
  scene.groupApplyState("dynamicshadow_off",{"seq":true});

  scene.addSequenceWaitValue(1);
  scene.groupApplyState("stand_off",{"seq":true});

  },checkAnimStatus(100));
}

// Describe this function...
function Reset_Stand_On() {
  setTimeout(() =>{;
  scene.addSequenceWaitValue(1);
  scene.groupApplyState("stand_on",{"seq":true});

  scene.addSequenceWaitValue(1);
  scene.groupApplyState("dynamicshadow_on",{"seq":true});

  scene.addSequenceWaitValue(1);
  scene.groupApplyState("gp_on",{"seq":true});

  },checkAnimStatus(500));
}

// Describe this function...
function ResetF2() {
  scene.addSequenceWaitValue(1);
  scene.groupApplyState("tilt_dim_off",{"seq":true});

  scene.addSequenceWaitValue(1);
  scene.groupApplyState("pivot_dim_off",{"seq":true});

  scene.addSequenceWaitValue(1);
  scene.groupApplyState("swivel_dim_off",{"seq":true});

  scene.addSequenceWaitValue(1);
  scene.groupApplyState("height_dim_off",{"seq":true});

  scene.addSequenceWaitValue(1);
  scene.groupApplyState("screen_for_video_off",{"seq":true});

  scene.addSequenceWaitValue(1);
  scene.groupApplyState("webxr_off",{"seq":true});

  scene.addSequenceWaitValue(1);
  if(scene.animIsPlaying("TILT_ANIM")) {scene.getAnim("TILT_ANIM").stop(); }

  scene.addSequenceWaitValue(1);
  if(scene.animIsPlaying("PIVOT_ANIM")) {scene.getAnim("PIVOT_ANIM").stop(); }

  scene.addSequenceWaitValue(1);
  if(scene.animIsPlaying("HEIGHT")) {scene.getAnim("HEIGHT").stop(); }

  scene.addSequenceWaitValue(1);
  if(scene.animIsPlaying("SWIVEL_ANIMATION")) {scene.getAnim("SWIVEL_ANIMATION").stop(); }

  scene.addSequenceWaitValue(1);
  if(scene.animIsPlaying("BOTTOM_PORT_MODULE")) {scene.getAnim("BOTTOM_PORT_MODULE").stop(); }

  setTimeout(() =>{;
  scene.addSequenceWaitValue(0);
  scene.animPlayInTime("BOTTOM_PORT_MODULE",1,1, function(){}); scene.clearRefine();
  scene.addSequenceWaitValue(0);
  scene.animPlayInTime("SWIVEL_ANIMATION",1,1, function(){}); scene.clearRefine();
  scene.addSequenceWaitValue(0);
  scene.animPlayInTime("HEIGHT",1,1, function(){}); scene.clearRefine();
  scene.addSequenceWaitValue(0);
  scene.animPlayInTime("TILT_ANIM",1,1, function(){}); scene.clearRefine();
  scene.addSequenceWaitValue(0);
  scene.animPlayInTime("PIVOT_ANIM",1,1, function(){}); scene.clearRefine();
  },1);
}

function ResetF3() {
  scene.addSequenceWaitValue(1);
  scene.groupApplyState("tilt_dim_off",{"seq":true});

  scene.addSequenceWaitValue(1);
  scene.groupApplyState("pivot_dim_off",{"seq":true});

  scene.addSequenceWaitValue(1);
  scene.groupApplyState("swivel_dim_off",{"seq":true});

  scene.addSequenceWaitValue(1);
  scene.groupApplyState("height_dim_off",{"seq":true});

  scene.addSequenceWaitValue(1);
  scene.groupApplyState("screen_for_video_off",{"seq":true});

  scene.addSequenceWaitValue(1);
  scene.groupApplyState("webxr_off",{"seq":true});

  scene.addSequenceWaitValue(1);
  if(scene.animIsPlaying("TILT_ANIM")) {scene.getAnim("TILT_ANIM").stop(); }

  scene.addSequenceWaitValue(1);
  if(scene.animIsPlaying("PIVOT_ANIM")) {scene.getAnim("PIVOT_ANIM").stop(); }

  scene.addSequenceWaitValue(1);
  if(scene.animIsPlaying("HEIGHT")) {scene.getAnim("HEIGHT").stop(); }

  scene.addSequenceWaitValue(1);
  if(scene.animIsPlaying("SWIVEL_ANIMATION")) {scene.getAnim("SWIVEL_ANIMATION").stop(); }

  setTimeout(() =>{
  scene.addSequenceWaitValue(0);
  scene.animPlayInTime("SWIVEL_ANIMATION",1,1, function(){}); scene.clearRefine();
  scene.addSequenceWaitValue(0);
  scene.animPlayInTime("HEIGHT",1,1, function(){}); scene.clearRefine();
  scene.addSequenceWaitValue(0);
  scene.animPlayInTime("TILT_ANIM",1,1, function(){}); scene.clearRefine();
  scene.addSequenceWaitValue(0);
  scene.animPlayInTime("PIVOT_ANIM",1,1, function(){}); scene.clearRefine();
  },1);
}

// Describe this function...
function ResetF() {
  scene.addSequenceWaitValue(1);
  scene.groupApplyState("tilt_dim_off",{"seq":true});

  scene.addSequenceWaitValue(1);
  scene.groupApplyState("pivot_dim_off",{"seq":true});

  scene.addSequenceWaitValue(1);
  scene.groupApplyState("swivel_dim_off",{"seq":true});

  scene.addSequenceWaitValue(1);
  scene.groupApplyState("height_dim_off",{"seq":true});

  scene.addSequenceWaitValue(1);
  scene.groupApplyState("screen_for_video_on",{"seq":true});

  scene.addSequenceWaitValue(1);
  scene.groupApplyState("webxr_off",{"seq":true});

  scene.addSequenceWaitValue(1);
  if(scene.animIsPlaying("TILT_ANIM")) {scene.getAnim("TILT_ANIM").stop(); }

  scene.addSequenceWaitValue(1);
  if(scene.animIsPlaying("PIVOT_ANIM")) {scene.getAnim("PIVOT_ANIM").stop(); }

  scene.addSequenceWaitValue(1);
  if(scene.animIsPlaying("HEIGHT")) {scene.getAnim("HEIGHT").stop(); }

  scene.addSequenceWaitValue(1);
  if(scene.animIsPlaying("SWIVEL_ANIMATION")) {scene.getAnim("SWIVEL_ANIMATION").stop(); }

  scene.addSequenceWaitValue(1);
  if(scene.animIsPlaying("BOTTOM_PORT_MODULE")) {scene.getAnim("BOTTOM_PORT_MODULE").stop(); }

  setTimeout(() =>{;
  scene.addSequenceWaitValue(0);
  scene.animPlayInTime("BOTTOM_PORT_MODULE",1,1, function(){}); scene.clearRefine();
  scene.addSequenceWaitValue(0);
  scene.animPlayInTime("SWIVEL_ANIMATION",1,1, function(){}); scene.clearRefine();
  scene.addSequenceWaitValue(0);
  scene.animPlayInTime("HEIGHT",1,1, function(){}); scene.clearRefine();
  scene.addSequenceWaitValue(0);
  scene.animPlayInTime("TILT_ANIM",1,1, function(){}); scene.clearRefine();
  scene.addSequenceWaitValue(0);
  scene.animPlayInTime("PIVOT_ANIM",1,1, function(){}); scene.clearRefine();
  },1);
}

// Describe this function...
function Reset_seq() {
  ResetF2();
  if (mob || getcurrentwidth <= 1280) {
    scene.addSequenceWaitValue(1);
    scene.gotoUINamedPosInTime("Render_Cam_F01_FL_Mob", (checkAnimStatus(1000)), undefined , slowInOut);

    scene._nav.SetLimits(undefined,undefined,undefined,undefined,25,60,15,(-17),45,(-4),undefined,undefined,undefined,0.3,undefined);
  } else if (isipad) {
    scene.addSequenceWaitValue(1);
    scene.gotoUINamedPosInTime("Render_Cam_F01_FL_Mob", (checkAnimStatus(1000)), undefined , slowInOut);

    scene._nav.SetLimits(undefined,undefined,undefined,undefined,25,60,15,(-17),45,(-4),undefined,undefined,undefined,0.3,undefined);
  } else {
    scene.addSequenceWaitValue(1);
    scene.gotoUINamedPosInTime("Render_Cam_F01_FL", (checkAnimStatus(1000)), undefined , slowInOut);

    scene._nav.SetLimits(undefined,undefined,undefined,undefined,22,45,20,(-20),24,15,undefined,undefined,undefined,0.3,undefined);
  }
  Reset_Stand_On();
  scene.addSequenceWaitValue(1);
  scene.setMaterialTransition(true, false,800);
    scene.addSequenceWaitValue(1);
    scene.groupApplyState("port_inside",{"seq":true});



}

// Describe this function...
function Height_seq() {
  ResetF();
  Reset_Stand_On();
  scene.addSequenceWaitValue(1);
  scene.groupApplyState("rear_view_stnd_on",{"seq":true});

  if (mob || getcurrentwidth <= 1280) {
    scene.addSequenceWaitValue(0);
    scene.gotoUINamedPosInTime("Render_Cam_Front_Height_F01_Mob", (checkAnimStatus(1200)), undefined , slowInOut);
    scene._nav.SetLimits(undefined,undefined,undefined,undefined,30,95,20,(-20),44,(-10),undefined,undefined,undefined,0.3,0);
  } else if (isipad) {
    scene.addSequenceWaitValue(0);
    scene.gotoUINamedPosInTime("Render_Cam_Front_Height_F01_Mob", (checkAnimStatus(1200)), undefined , slowInOut);
    scene._nav.SetLimits(undefined,undefined,undefined,undefined,30,95,20,(-20),44,(-10),undefined,undefined,undefined,0.3,0);
  } else if (isMac) {
    scene.addSequenceWaitValue(0);
    scene.gotoUINamedPosInTime("Render_Cam_Front_Height_F01", (checkAnimStatus(1200)), undefined , slowInOut);
    scene._nav.SetLimits(undefined,undefined,undefined,undefined,30,95,20,(-20),44,(-10),undefined,undefined,undefined,0.3,0);
  } else {
    scene.addSequenceWaitValue(0);
    scene.gotoUINamedPosInTime("Render_Cam_Front_Height_F01", (checkAnimStatus(1200)), undefined , slowInOut);
    scene._nav.SetLimits(undefined,undefined,undefined,undefined,22,65,20,(-20),28,15,undefined,undefined,undefined,0.3,0);
  }
  heightdimtime = setTimeout(() =>{;
  scene.addSequenceWaitValue(1);
  scene.animPlayInTime("HEIGHT",20,2300, function(){}); scene.clearRefine();

  scene.addSequenceWaitValue(1);
  // scene.groupApplyState("height_dim_on",{"seq":true});

  },1300);
  scene.addSequenceWaitValue(1);
  scene.setMaterialTransition(true, false,800);
    scene.addSequenceWaitValue(1);
    scene.groupApplyState("port_inside",{"seq":true});



}

// Describe this function...
function AmbientLightSensor_seq() {
  scene.addSequenceWaitValue(1);
  scene.groupApplyState("webxr_off",{"seq":true});

  scene.addSequenceWaitValue(0);
  scene.animPlayInTime("BOTTOM_PORT_MODULE",1,(checkAnimStatus(1)), function(){}); scene.clearRefine();
  scene.addSequenceWaitValue(0);
  scene.animPlayInTime("SWIVEL_ANIMATION",1,(checkAnimStatus(1)), function(){}); scene.clearRefine();
  scene.addSequenceWaitValue(0);
  scene.animPlayInTime("HEIGHT",1,(checkAnimStatus(1)), function(){}); scene.clearRefine();
  scene.addSequenceWaitValue(0);
  scene.animPlayInTime("TILT_ANIM",1,(checkAnimStatus(1)), function(){}); scene.clearRefine();
  scene.addSequenceWaitValue(0);
  scene.animPlayInTime("PIVOT_ANIM",1,(checkAnimStatus(1)), function(){}); scene.clearRefine();
  scene.addSequenceWaitValue(1);
  scene.groupApplyState("tilt_dim_off",{"seq":true});

  scene.addSequenceWaitValue(1);
  scene.groupApplyState("pivot_dim_off",{"seq":true});

  scene.addSequenceWaitValue(1);
  scene.groupApplyState("swivel_dim_off",{"seq":true});

  scene.addSequenceWaitValue(1);
  scene.groupApplyState("height_dim_off",{"seq":true});

  scene.addSequenceWaitValue(1);
  scene.groupApplyState("screen_for_video_on",{"seq":true});

  if (mob || getcurrentwidth <= 1280) {
    scene.addSequenceWaitValue(1);
    scene.gotoUINamedPosInTime("Render_Cam_F01_Top_Down", (checkAnimStatus(1000)), undefined , slowInOut);

    scene._nav.SetLimits(undefined,undefined,undefined,undefined,25,55,20,(-30),34,(-10),undefined,undefined,undefined,0.5,0.38);
  } else if (isipad) {
    scene.addSequenceWaitValue(1);
    scene.gotoUINamedPosInTime("Render_Cam_F01_Top_Down", (checkAnimStatus(1000)), undefined , slowInOut);

    scene._nav.SetLimits(undefined,undefined,undefined,undefined,25,55,20,(-30),34,(-10),undefined,undefined,undefined,0.5,0.38);
  } else {
    scene.addSequenceWaitValue(1);
    scene.gotoUINamedPosInTime("Render_Cam_F01_Top_Down", (checkAnimStatus(1000)), undefined , slowInOut);

    scene._nav.SetLimits(undefined,undefined,undefined,undefined,25,55,20,(-30),34,(-1),undefined,undefined,undefined,0.5,0.38);
    setTimeout(() =>{;
    scene.addSequenceWaitValue(1);
    scene.groupApplyState("stand_on",{"seq":true});

    scene.addSequenceWaitValue(1);
    scene.groupApplyState("gp_on",{"seq":true});

    scene.addSequenceWaitValue(1);
    scene.groupApplyState("dynamicshadow_on",{"seq":true});

    },checkAnimStatus(500));
  }
}

// Describe this function...
function Screen_seq() {
  ResetF();
  Reset_Stand_On();
  scene.addSequenceWaitValue(1);
  scene.groupApplyState("screen_for_video_off",{"seq":true});

  scene.addSequenceWaitValue(1);
  scene.groupApplyState("rear_view_stnd_on",{"seq":true});

  if (mob || getcurrentwidth <= 1280) {
    scene.addSequenceWaitValue(0);
    scene.gotoUINamedPosInTime("Render_Cam_F01_F_Mob", (checkAnimStatus(1000)), undefined , slowInOut);
    scene._nav.SetLimits(undefined,undefined,undefined,undefined,25,80,15,(-17),45,(-4),undefined,undefined,undefined,0.3,0);
  } else if (isipad) {
    scene.addSequenceWaitValue(0);
    scene.gotoUINamedPosInTime("Render_Cam_F01_F_Mob", (checkAnimStatus(1000)), undefined , slowInOut);
    scene._nav.SetLimits(undefined,undefined,undefined,undefined,25,80,15,(-17),45,(-4),undefined,undefined,undefined,0.3,0);
  } else {
    scene.addSequenceWaitValue(0);
    scene.gotoUINamedPosInTime("Render_Cam_F01_F", (checkAnimStatus(1000)), undefined , slowInOut);
    scene._nav.SetLimits(undefined,undefined,undefined,undefined,22,45,20,(-20),24,15,undefined,undefined,undefined,0.3,0);
  }
  scene.addSequenceWaitValue(1);
  scene.setMaterialTransition(true, false,800);
    scene.addSequenceWaitValue(1);
    scene.groupApplyState("port_inside",{"seq":true});



}

// Describe this function...
function reverseAllAnimForWebXR() {
  scene.addSequenceWaitValue(0);
  scene.animPlayInTime("SWIVEL_ANIMATION",1,(checkAnimStatus(1)), function(){}); scene.clearRefine();
  scene.addSequenceWaitValue(0);
  scene.animPlayInTime("HEIGHT",1,(checkAnimStatus(1)), function(){}); scene.clearRefine();
  scene.addSequenceWaitValue(0);
  scene.animPlayInTime("PIVOT_ANIM",1,(checkAnimStatus(1)), function(){}); scene.clearRefine();
  scene.addSequenceWaitValue(0);
  scene.animPlayInTime("TILT_ANIM",1,(checkAnimStatus(1)), function(){}); scene.clearRefine();
  scene.addSequenceWaitValue(1);
  scene.groupApplyState("dynamicshadow_on",{"seq":true});

  scene.addSequenceWaitValue(1);
  scene.groupApplyState("height_dim_off",{"seq":true});

  scene.addSequenceWaitValue(1);
  scene.groupApplyState("pivot_dim_off",{"seq":true});

  scene.addSequenceWaitValue(1);
  scene.groupApplyState("swivel_dim_off",{"seq":true});

  scene.addSequenceWaitValue(1);
  scene.groupApplyState("tilt_dim_off",{"seq":true});

  scene.addSequenceWaitValue(1);
  scene.groupApplyState("rear_view_stnd_on",{"seq":true});

  scene.addSequenceWaitValue(1);
  scene.groupApplyState("port_inside",{"seq":true});

  scene.addSequenceWaitValue(1);
  scene.groupApplyState("screen_for_video_off",{"seq":true});

  scene.addSequenceWaitValue(1);
  scene.groupApplyState("stand_on",{"seq":true});

  scene.addSequenceWaitValue(1);
  scene.groupApplyState("ref_off",{"seq":true});

  scene.addSequenceWaitValue(1);
  scene.groupApplyState("webxr_on",{"seq":true});

}

// Describe this function...
function Rear_seq() {
  scene.addSequenceWaitValue(1);
  scene.groupApplyState("webxr_off",{"seq":true});

  scene.addSequenceWaitValue(1);
  scene.groupApplyState("screen_for_video_on",{"seq":true});

  scene.addSequenceWaitValue(0);
  scene.animPlayInTime("HEIGHT",2,(checkAnimStatus(300)), function(){}); scene.clearRefine();
  scene.addSequenceWaitValue(1);
  scene.groupApplyState("rear_view_stnd_on",{"seq":true});

  if (mob || getcurrentwidth <= 1280) {
    scene.addSequenceWaitValue(0);
    scene.gotoUINamedPosInTime("Render_Cam_F05_Rear_Mob", (checkAnimStatus(1000)), undefined , slowInOut);
    scene._nav.SetLimits(undefined,undefined,undefined,undefined,25,80,15,(-17),45,(-4),undefined,undefined,undefined,0.3,undefined);
  } else if (isipad) {
    scene.addSequenceWaitValue(0);
    scene.gotoUINamedPosInTime("Render_Cam_F05_Rear_Mob", (checkAnimStatus(1000)), undefined , slowInOut);
    scene._nav.SetLimits(undefined,undefined,undefined,undefined,25,80,15,(-17),45,(-4),undefined,undefined,undefined,0.3,undefined);
  } else {
    scene.addSequenceWaitValue(0);
    scene.gotoUINamedPosInTime("Render_Cam_F05_Rear", (checkAnimStatus(1200)), undefined , slowInOut);
    scene._nav.SetLimits(undefined,undefined,undefined,undefined,22,45,20,(-20),24,15,undefined,undefined,undefined,0.3,undefined);
  }
  setTimeout(() =>{;
  if (mob || getcurrentwidth <= 1280) {
    scene.addSequenceWaitValue(0);
    scene.gotoUINamedPosInTime("Render_Cam_F05_Rear_Zoomin_Mob", (checkAnimStatus(1200)), undefined , slowInOut);
  } else if (false) {
  } else {
    scene.addSequenceWaitValue(0);
    scene.gotoUINamedPosInTime("Render_Cam_F05_Rear_Zoomin", (checkAnimStatus(1200)), undefined , slowInOut);
  }
  },checkAnimStatus(1500));
  Reset_Stand_On();
  scene.addSequenceWaitValue(1);
  scene.setMaterialTransition(true, false,800);
    scene.addSequenceWaitValue(1);
    scene.groupApplyState("port_inside",{"seq":true});



  scene.addSequenceWaitValue(0);
  scene.animPlayInTime("BOTTOM_PORT_MODULE",1,1, function(){}); scene.clearRefine();
}

// Describe this function...
function Pivot_seq() {
  ResetF();
  Reset_Stand_On();
  scene.addSequenceWaitValue(1);
  scene.groupApplyState("rear_view_stnd_on",{"seq":true});

  if (mob || getcurrentwidth <= 1280) {
    scene.addSequenceWaitValue(0);
    scene.gotoUINamedPosInTime("Render_Cam_F01_Pivot_Mob", (checkAnimStatus(1200)), undefined , slowInOut);
    scene._nav.SetLimits(undefined,undefined,undefined,undefined,30,65,20,(-20),44,(-10),undefined,undefined,undefined,0.3,0);
  } else if (isipad) {
    scene.addSequenceWaitValue(0);
    scene.gotoUINamedPosInTime("Render_Cam_F01_Pivot", (checkAnimStatus(1200)), undefined , slowInOut);
    scene._nav.SetLimits(undefined,undefined,undefined,undefined,30,65,20,(-20),44,(-10),undefined,undefined,undefined,0.3,0);
  } else {
    scene.addSequenceWaitValue(0);
    scene.gotoUINamedPosInTime("Render_Cam_F01_Pivot", (checkAnimStatus(1200)), undefined , slowInOut);
    scene._nav.SetLimits(undefined,undefined,undefined,undefined,22,65,20,(-20),36,15,undefined,undefined,undefined,0.3,0);
  }
  pivotdimtime = setTimeout(() =>{;
  scene.addSequenceWaitValue(1);
  // scene.groupApplyState("pivot_dim_on",{"seq":true});

  scene.addSequenceWaitValue(1);
  scene.animPlayInTime("HEIGHT",5,1800, function(){  scene.addSequenceWaitValue(1);
    scene.animPlayInTime("TILT_ANIM",5,1000, function(){}); scene.clearRefine();

  }); scene.clearRefine();

  scene.addSequenceWaitValue(1);
  scene.animPlayInTime("PIVOT_ANIM",54,6500, function(){  scene.addSequenceWaitValue(1);
    scene.animPlayInTime("TILT_ANIM",1,1600, function(){  scene.addSequenceWaitValue(1);
      scene.animPlayInTime("HEIGHT",1,1500, function(){}); scene.clearRefine();

    }); scene.clearRefine();

  }); scene.clearRefine();

  },1200);
  scene.addSequenceWaitValue(1);
  scene.setMaterialTransition(true, false,800);
    scene.addSequenceWaitValue(1);
    scene.groupApplyState("port_inside",{"seq":true});



}

// Describe this function...
function AmbientLightSensorZoomout_seq() {
  ResetF();
  Reset_Stand_On();
  scene.addSequenceWaitValue(1);
  scene.groupApplyState("all_view_stnd_on",{"seq":true});

  if (mob || getcurrentwidth <= 1280) {
    scene.addSequenceWaitValue(1);
    scene.gotoUINamedPosInTime("Render_Cam_F01_Top_Down_Zoomout", (checkAnimStatus(1000)), undefined , slowInOut);

    scene._nav.SetLimits(undefined,undefined,undefined,undefined,25,55,20,(-30),34,(-10),undefined,undefined,undefined,0.5,0);
  } else if (isipad) {
    scene.addSequenceWaitValue(1);
    scene.gotoUINamedPosInTime("Render_Cam_F01_Top_Down_Zoomout", (checkAnimStatus(1000)), undefined , slowInOut);

    scene._nav.SetLimits(undefined,undefined,undefined,undefined,25,55,20,(-30),34,(-10),undefined,undefined,undefined,0.5,0);
  } else {
    scene.addSequenceWaitValue(1);
    scene.gotoUINamedPosInTime("Render_Cam_F01_Top_Down_Zoomout", (checkAnimStatus(1000)), undefined , slowInOut);

    scene._nav.SetLimits(undefined,undefined,undefined,undefined,25,45,20,(-30),14,(-1),undefined,undefined,undefined,0.5,0);
  }
  scene.addSequenceWaitValue(1);
  scene.setMaterialTransition(true, false,800);
    scene.addSequenceWaitValue(1);
    scene.groupApplyState("port_inside",{"seq":true});



}

// Describe this function...
function RearZoomOut_seq() {
  scene.addSequenceWaitValue(1);
  scene.groupApplyState("webxr_off",{"seq":true});

  scene.addSequenceWaitValue(1);
  scene.groupApplyState("screen_for_video_on",{"seq":true});

  scene.addSequenceWaitValue(0);
  scene.animPlayInTime("HEIGHT",2,(checkAnimStatus(300)), function(){}); scene.clearRefine();
  if (mob || getcurrentwidth <= 1280) {
    scene.addSequenceWaitValue(0);
    scene.gotoUINamedPosInTime("Render_Cam_F05_Rear_Mob", (checkAnimStatus(1000)), undefined , slowInOut);
    scene._nav.SetLimits(undefined,undefined,undefined,undefined,30,80,15,(-17),45,(-4),undefined,undefined,undefined,0.3,0);
  } else if (isipad) {
    scene.addSequenceWaitValue(0);
    scene.gotoUINamedPosInTime("Render_Cam_F05_Rear_Mob", (checkAnimStatus(1000)), undefined , slowInOut);
    scene._nav.SetLimits(undefined,undefined,undefined,undefined,30,80,15,(-17),45,(-4),undefined,undefined,undefined,0.3,0);
  } else {
    scene.addSequenceWaitValue(0);
    scene.gotoUINamedPosInTime("Render_Cam_F05_Rear", (checkAnimStatus(1200)), undefined , slowInOut);
    scene._nav.SetLimits(undefined,undefined,undefined,undefined,30,45,20,(-20),24,15,undefined,undefined,undefined,0.3,0);
  }
  scene.addSequenceWaitValue(1);
  scene.setMaterialTransition(true, false,800);
    scene.addSequenceWaitValue(1);
    scene.groupApplyState("port_inside",{"seq":true});



  Reset_Stand_On();
}

// Describe this function...
function QuickAccessPorts_Seq() {
  ResetF3();
  scene.addSequenceWaitValue(1);
  scene.groupApplyState("webxr_off",{"seq":true});

  scene.addSequenceWaitValue(1);
  scene.groupApplyState("rear_view_stnd_on",{"seq":true});

  scene.addSequenceWaitValue(1);
  scene.groupApplyState("screen_for_video_on",{"seq":true});

  if (mob || getcurrentwidth <= 1280) {
    scene.addSequenceWaitValue(1);
    scene.gotoUINamedPosInTime("Render_Cam_F10_Front_Port_Mob", (checkAnimStatus(1500)), undefined , slowInOut);

    scene._nav.SetLimits(undefined,undefined,undefined,undefined,25,65,15,(-17),45,(-4),undefined,undefined,undefined,0.3,undefined);
  } else if (isipad) {
    scene.addSequenceWaitValue(1);
    scene.gotoUINamedPosInTime("Render_Cam_F10_Front_Port_Mob", (checkAnimStatus(1500)), undefined , slowInOut);

    scene._nav.SetLimits(undefined,undefined,undefined,undefined,25,65,15,(-17),45,(-4),undefined,undefined,undefined,0.3,undefined);
  } else {
    scene.addSequenceWaitValue(1);
    scene.gotoUINamedPosInTime("Render_Cam_F10_Front_Port", (checkAnimStatus(1500)), undefined , slowInOut);

    scene._nav.SetLimits(undefined,undefined,undefined,undefined,25,45,20,(-20),24,15,undefined,undefined,undefined,0.3,undefined);
  }
  Reset_Stand_On();
  setTimeout(() => {
    scene.addSequenceWaitValue(0);
  scene.animPlayAllChildrenInTime("BOTTOM_PORT_MODULE",10,(checkAnimStatus(2000)), function(){});
  scene.addSequenceWaitValue(1);
  scene.setMaterialTransition(true, false,(checkAnimStatus(800)));
    scene.addSequenceWaitValue(1);
    scene.groupApplyState("port_outside",{"seq":true});
  }, 1);
  
}

// Describe this function...
function Tilt_seq() {
  ResetF();
  Reset_Stand_On();
  scene.addSequenceWaitValue(1);
  scene.groupApplyState("all_view_stnd_on",{"seq":true});

  if (mob || getcurrentwidth <= 1280) {
    scene.addSequenceWaitValue(0);
    scene.gotoUINamedPosInTime("Render_Cam_F05_L_Mob", (checkAnimStatus(1200)), undefined , slowInOut);
    scene._nav.SetLimits(undefined,undefined,undefined,undefined,30,95,20,(-20),44,(-10),undefined,undefined,undefined,0.3,0);
  } else if (isipad) {
    scene.addSequenceWaitValue(0);
    scene.gotoUINamedPosInTime("Render_Cam_F05_L_Mob", (checkAnimStatus(1200)), undefined , slowInOut);
    scene._nav.SetLimits(undefined,undefined,undefined,undefined,30,95,20,(-20),44,(-10),undefined,undefined,undefined,0.3,0);
  } else {
    scene.addSequenceWaitValue(0);
    scene.gotoUINamedPosInTime("Render_Cam_F05_L", (checkAnimStatus(1200)), undefined , slowInOut);
    scene._nav.SetLimits(undefined,undefined,undefined,undefined,22,45,20,(-20),30,15,undefined,undefined,undefined,0.3,0);
  }
  tiltdimtime = setTimeout(() =>{;
  scene.addSequenceWaitValue(1);
  // scene.groupApplyState("tilt_dim_on",{"seq":true});

  scene.addSequenceWaitValue(1);
  scene.animPlayInTime("TILT_ANIM",20,1500, function(){}); scene.clearRefine();

  },1300);
  scene.addSequenceWaitValue(1);
  scene.setMaterialTransition(true, false,800);
    scene.addSequenceWaitValue(1);
    scene.groupApplyState("port_inside",{"seq":true});



}

// Describe this function...
function Port_seq() {
  ResetF();
  Reset_Stand_off();
  scene.addSequenceWaitValue(1);
  scene.groupApplyState("rear_view_stnd_on",{"seq":true});

  if (mob) {
    scene.addSequenceWaitValue(0);
    // alert()
    scene.gotoUINamedPosInTime("Render_Cam_F01_Port_Mob", (checkAnimStatus(1000)), undefined , slowInOut);
    scene._nav.SetLimits(undefined,undefined,undefined,undefined,20,55,20,(-20),5,2,undefined,undefined,0.5,undefined,0.48);
  } else if (getcurrentwidth <= 1280){
    scene.addSequenceWaitValue(0);
    scene.gotoUINamedPosInTime("Render_Cam_F01_Port", (checkAnimStatus(1000)), undefined , slowInOut);
    scene._nav.SetLimits(undefined,undefined,undefined,undefined,15,45,10,(-10),5,-2,undefined,undefined,0.5,undefined,0.48);
  }else if (isipad) {
    scene.addSequenceWaitValue(0);
    scene.gotoUINamedPosInTime("Render_Cam_F01_Port_Zoomout", (checkAnimStatus(1000)), undefined , slowInOut);
    scene._nav.SetLimits(undefined,undefined,undefined,undefined,20,55,20,(-20),5,2,undefined,undefined,0.5,undefined,0.48);
  } else {
    scene.addSequenceWaitValue(0);
    scene.gotoUINamedPosInTime("Render_Cam_F01_Port", (checkAnimStatus(1000)), undefined , slowInOut);
    scene._nav.SetLimits(undefined,undefined,undefined,undefined,15,45,10,(-10),5,-2,undefined,undefined,0.5,undefined,0.48);
  }
  scene.addSequenceWaitValue(1);
  scene.setMaterialTransition(true, false,800);
    scene.addSequenceWaitValue(1);
    scene.groupApplyState("port_inside",{"seq":true});



}

// Describe this function...
function QuickAccessPortsZoomout_seq() {
  Reset_Stand_On();
  if (mob || getcurrentwidth <= 1280) {
    scene.addSequenceWaitValue(1);
    scene.gotoUINamedPosInTime("Render_Cam_F10_Front_Port_Zoomout", (checkAnimStatus(1000)), undefined , slowInOut);

    scene._nav.SetLimits(undefined,undefined,undefined,undefined,25,65,15,(-17),45,(-4),undefined,undefined,undefined,0.3,0);
  } else if (isipad) {
    scene.addSequenceWaitValue(1);
    scene.gotoUINamedPosInTime("Render_Cam_F10_Front_Port_Zoomout", (checkAnimStatus(1000)), undefined , slowInOut);

    scene._nav.SetLimits(undefined,undefined,undefined,undefined,25,65,15,(-17),45,(-4),undefined,undefined,undefined,0.3,0);
  } else {
    scene.addSequenceWaitValue(1);
    scene.gotoUINamedPosInTime("Render_Cam_F10_Front_Port_Zoomout", (checkAnimStatus(1000)), undefined , slowInOut);

    scene._nav.SetLimits(undefined,undefined,undefined,undefined,25,45,20,(-20),24,15,undefined,undefined,undefined,0.3,0);
  }
  scene.addSequenceWaitValue(0);
  scene.animPlayAllChildrenInTime("BOTTOM_PORT_MODULE",10,(checkAnimStatus(2000)), function(){});
  scene.addSequenceWaitValue(1);
  scene.setMaterialTransition(true, false,(checkAnimStatus(800)));
    scene.addSequenceWaitValue(1);
    scene.groupApplyState("port_outside",{"seq":true});



}

// Describe this function...
function Swivel_seq() {
  ResetF();
  Reset_Stand_On();
  scene.addSequenceWaitValue(1);
  scene.groupApplyState("rear_view_stnd_on",{"seq":true});

  if (mob || getcurrentwidth <= 1280) {
    scene.addSequenceWaitValue(0);
    scene.gotoUINamedPosInTime("Render_Cam_F01_Top_Mob", (checkAnimStatus(1200)), undefined , slowInOut);
    scene._nav.SetLimits(undefined,undefined,undefined,undefined,30,95,20,(-20),34,(-10),undefined,undefined,undefined,0.6,0);
  } else if (isipad) {
    scene.addSequenceWaitValue(0);
    scene.gotoUINamedPosInTime("Render_Cam_F01_Top_Zoomout", (checkAnimStatus(1200)), undefined , slowInOut);
    scene._nav.SetLimits(undefined,undefined,undefined,undefined,30,95,20,(-20),34,(-10),undefined,undefined,undefined,0.6,0);
  } else if (isMac) {
    scene.addSequenceWaitValue(0);
    scene.gotoUINamedPosInTime("Render_Cam_F01_Top", (checkAnimStatus(1200)), undefined , slowInOut);
    scene._nav.SetLimits(undefined,undefined,undefined,undefined,30,95,20,(-20),34,(-10),undefined,undefined,undefined,0.6,0);
  } else {
    scene.addSequenceWaitValue(0);
    scene.gotoUINamedPosInTime("Render_Cam_F01_Top", (checkAnimStatus(1200)), undefined , slowInOut);
    scene._nav.SetLimits(undefined,undefined,undefined,undefined,22,45,20,(-20),5,1,undefined,undefined,undefined,0.6,0);
  }
  swiveldimtime = setTimeout(() =>{;
  scene.addSequenceWaitValue(1);
  // scene.groupApplyState("swivel_dim_on",{"seq":true});

  scene.addSequenceWaitValue(1);
  scene.animPlayInTime("SWIVEL_ANIMATION",22,2000, function(){}); scene.clearRefine();

  },1200);
  scene.addSequenceWaitValue(1);
  scene.setMaterialTransition(true, false,800);
    scene.addSequenceWaitValue(1);
    scene.groupApplyState("port_inside",{"seq":true});



}

// Describe this function...
function PortZoomout_seq() {
  ResetF();
  Reset_Stand_off();
  if (mob || getcurrentwidth <= 1280) {
    scene.addSequenceWaitValue(0);
    scene.gotoUINamedPosInTime("Render_Cam_F01_Port_Mob_Zoomout", (checkAnimStatus(1000)), undefined , slowInOut);
    scene._nav.SetLimits(undefined,undefined,undefined,undefined,20,50,20,(-20),5,2,undefined,undefined,undefined,0.5,48);
  } else if (isipad) {
    scene.addSequenceWaitValue(0);
    scene.gotoUINamedPosInTime("Render_Cam_F01_Port_Mob_Zoomout", (checkAnimStatus(1000)), undefined , slowInOut);
    scene._nav.SetLimits(undefined,undefined,undefined,undefined,20,50,20,(-20),5,2,undefined,undefined,undefined,0.5,48);
  } else {
    scene.addSequenceWaitValue(0);
    scene.gotoUINamedPosInTime("Render_Cam_F01_Port_Zoomout", (checkAnimStatus(1000)), undefined , slowInOut);
    scene._nav.SetLimits(undefined,undefined,undefined,undefined,15,45,10,(-10),5,2,undefined,undefined,undefined,0.5,48);
  }
  scene.addSequenceWaitValue(1);
  scene.groupApplyState("ref_off",{"seq":true});

  scene.addSequenceWaitValue(1);
  scene.setMaterialTransition(true, false,800);
    scene.addSequenceWaitValue(1);
    scene.groupApplyState("port_inside",{"seq":true});



}

// Describe this function...
function Left_seq() {
  Reset_Stand_On();
  ResetF();
  if (mob || getcurrentwidth <= 1280) {
    scene.addSequenceWaitValue(0);
    scene.gotoUINamedPosInTime("Render_Cam_F05_L_Mob", (checkAnimStatus(1200)), undefined , slowInOut);
    scene._nav.SetLimits((-45),90,0,89,undefined,undefined,undefined,undefined,undefined,undefined,undefined,undefined,undefined,undefined,undefined);
  } else if (isipad) {
    scene.addSequenceWaitValue(0);
    scene.gotoUINamedPosInTime("Render_Cam_F05_L_Mob", (checkAnimStatus(1200)), undefined , slowInOut);
    scene._nav.SetLimits((-45),90,0,89,undefined,undefined,undefined,undefined,undefined,undefined,undefined,undefined,undefined,undefined,undefined);
  } else {
    scene.addSequenceWaitValue(0);
    scene.gotoUINamedPosInTime("Render_Cam_F05_L", (checkAnimStatus(1200)), undefined , slowInOut);
    scene._nav.SetLimits((-45),90,0,89,undefined,undefined,undefined,undefined,undefined,undefined,undefined,undefined,undefined,undefined,undefined);
  }
  scene.addSequenceWaitValue(1);
  scene.setMaterialTransition(true, false,800);
    scene.addSequenceWaitValue(1);
    scene.groupApplyState("port_inside",{"seq":true});



}

// Describe this function...
function SwivelZoomout_Seq() {
  ResetF();
  Reset_Stand_On();
  if (mob || getcurrentwidth <= 1280) {
    scene.addSequenceWaitValue(0);
    scene.gotoUINamedPosInTime("Render_Cam_F01_Top_Zoomout", (checkAnimStatus(1000)), undefined , slowInOut);
    scene._nav.SetLimits((-45),90,0,89,undefined,undefined,undefined,undefined,undefined,undefined,undefined,undefined,undefined,undefined,undefined);
  } else if (isipad) {
    scene.addSequenceWaitValue(0);
    scene.gotoUINamedPosInTime("Render_Cam_F01_Top_Zoomout", (checkAnimStatus(1000)), undefined , slowInOut);
    scene._nav.SetLimits((-45),90,0,89,undefined,undefined,undefined,undefined,undefined,undefined,undefined,undefined,undefined,undefined,undefined);
  } else {
    scene.addSequenceWaitValue(0);
    scene.gotoUINamedPosInTime("Render_Cam_F01_Top_Zoomout", (checkAnimStatus(1000)), undefined , slowInOut);
    scene._nav.SetLimits((-45),90,0,89,undefined,undefined,undefined,undefined,undefined,undefined,undefined,undefined,undefined,undefined,undefined);
  }
  scene.addSequenceWaitValue(1);
  scene.groupApplyState("swivel_dim_on",{"seq":true});

  scene.addSequenceWaitValue(1);
  scene.animPlayInTime("SWIVEL_ANIMATION",22,2000, function(){}); scene.clearRefine();

  scene.addSequenceWaitValue(1);
  scene.setMaterialTransition(true, false,800);
    scene.addSequenceWaitValue(1);
    scene.groupApplyState("port_inside",{"seq":true});



}

// Describe this function...
function Right_seq() {
  ResetF();
  if (mob || getcurrentwidth <= 1280) {
    scene.addSequenceWaitValue(0);
    scene.gotoUINamedPosInTime("Render_Cam_F05_R_Mob", (checkAnimStatus(1200)), undefined , slowInOut);
    scene._nav.SetLimits((-45),90,0,89,undefined,undefined,undefined,undefined,undefined,undefined,undefined,undefined,undefined,undefined,undefined);
  } else if (isipad) {
    scene.addSequenceWaitValue(0);
    scene.gotoUINamedPosInTime("Render_Cam_F05_R_Mob", (checkAnimStatus(1200)), undefined , slowInOut);
    scene._nav.SetLimits((-45),90,0,89,undefined,undefined,undefined,undefined,undefined,undefined,undefined,undefined,undefined,undefined,undefined);
  } else {
    scene.addSequenceWaitValue(0);
    scene.gotoUINamedPosInTime("Render_Cam_F05_R", (checkAnimStatus(1200)), undefined , slowInOut);
    scene._nav.SetLimits((-45),90,0,89,undefined,undefined,undefined,undefined,undefined,undefined,undefined,undefined,undefined,undefined,undefined);
  }
  Reset_Stand_On();
  scene.addSequenceWaitValue(1);
  scene.setMaterialTransition(true, false,800);
    scene.addSequenceWaitValue(1);
    scene.groupApplyState("port_inside",{"seq":true});



}


// scene.setAnimUseFrames(true);
animationStatus = 'ON';

function * Reset(){
scene.resetSequenceWaitValue();
console.log("Reset. STEP 0");
  Reset_seq();
}


function * AdditionalFeatures(){
scene.resetSequenceWaitValue();
console.log("AdditionalFeatures. STEP 0");
}


function * Adjustability(){
scene.resetSequenceWaitValue();
console.log("Adjustability. STEP 0");
}


function * ProductView(){
scene.resetSequenceWaitValue();
console.log("ProductView. STEP 0");
}


function * Height(){
scene.resetSequenceWaitValue();
console.log("Height. STEP 0");
  Height_seq();
}


function * AmbientLightSensor(){
scene.resetSequenceWaitValue();
console.log("AmbientLightSensor. STEP 0");
  AmbientLightSensor_seq();
}


function * Screen(){
scene.resetSequenceWaitValue();
console.log("Screen. STEP 0");
  Screen_seq();
}


function * Rear(){
scene.resetSequenceWaitValue();
console.log("Rear. STEP 0");
  Rear_seq();
}


function * Pivot(){
scene.resetSequenceWaitValue();
console.log("Pivot. STEP 0");
  Pivot_seq();
}


function * AmbientLightSensorZoomout(){
scene.resetSequenceWaitValue();
console.log("AmbientLightSensorZoomout. STEP 0");
  AmbientLightSensorZoomout_seq();
}


function * RearZoomOut(){
scene.resetSequenceWaitValue();
console.log("RearZoomOut. STEP 0");
  RearZoomOut_seq();
}


function * QuickAccessPorts(){
scene.resetSequenceWaitValue();
console.log("QuickAccessPorts. STEP 0");
  QuickAccessPorts_Seq();
}


function * Tilt(){
scene.resetSequenceWaitValue();
console.log("Tilt. STEP 0");
  Tilt_seq();
}


function * Port(){
scene.resetSequenceWaitValue();
console.log("Port. STEP 0");
  Port_seq();
}


function * QuickAccessPortsZoomout(){
scene.resetSequenceWaitValue();
console.log("QuickAccessPortsZoomout. STEP 0");
  QuickAccessPortsZoomout_seq();
}


function * Swivel(){
scene.resetSequenceWaitValue();
console.log("Swivel. STEP 0");
  Swivel_seq();
}


function * PortZoomout(){
scene.resetSequenceWaitValue();
console.log("PortZoomout. STEP 0");
  PortZoomout_seq();
}


function * Left(){
scene.resetSequenceWaitValue();
console.log("Left. STEP 0");
  Left_seq();
}


function * SwivelZoomout(){
scene.resetSequenceWaitValue();
console.log("SwivelZoomout. STEP 0");
  SwivelZoomout_Seq();
}


function * Right(){
scene.resetSequenceWaitValue();
console.log("Right. STEP 0");
  Right_seq();
}
