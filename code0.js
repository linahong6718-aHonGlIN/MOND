gdjs.PacManGameCode = {};
gdjs.PacManGameCode.localVariables = [];
gdjs.PacManGameCode.forEachIndex2 = 0;

gdjs.PacManGameCode.forEachObjects2 = [];

gdjs.PacManGameCode.forEachTemporary2 = null;

gdjs.PacManGameCode.forEachTotalCount2 = 0;

gdjs.PacManGameCode.GDPlayerObjects1= [];
gdjs.PacManGameCode.GDPlayerObjects2= [];
gdjs.PacManGameCode.GDPlayerObjects3= [];
gdjs.PacManGameCode.GDPlayerObjects4= [];
gdjs.PacManGameCode.GDPelletObjects1= [];
gdjs.PacManGameCode.GDPelletObjects2= [];
gdjs.PacManGameCode.GDPelletObjects3= [];
gdjs.PacManGameCode.GDPelletObjects4= [];
gdjs.PacManGameCode.GDWallObjects1= [];
gdjs.PacManGameCode.GDWallObjects2= [];
gdjs.PacManGameCode.GDWallObjects3= [];
gdjs.PacManGameCode.GDWallObjects4= [];
gdjs.PacManGameCode.GDScoreTextObjects1= [];
gdjs.PacManGameCode.GDScoreTextObjects2= [];
gdjs.PacManGameCode.GDScoreTextObjects3= [];
gdjs.PacManGameCode.GDScoreTextObjects4= [];
gdjs.PacManGameCode.GDBackgroundObjects1= [];
gdjs.PacManGameCode.GDBackgroundObjects2= [];
gdjs.PacManGameCode.GDBackgroundObjects3= [];
gdjs.PacManGameCode.GDBackgroundObjects4= [];
gdjs.PacManGameCode.GDPowerPelletObjects1= [];
gdjs.PacManGameCode.GDPowerPelletObjects2= [];
gdjs.PacManGameCode.GDPowerPelletObjects3= [];
gdjs.PacManGameCode.GDPowerPelletObjects4= [];
gdjs.PacManGameCode.GDEnemyObjects1= [];
gdjs.PacManGameCode.GDEnemyObjects2= [];
gdjs.PacManGameCode.GDEnemyObjects3= [];
gdjs.PacManGameCode.GDEnemyObjects4= [];
gdjs.PacManGameCode.GDEnemy2Objects1= [];
gdjs.PacManGameCode.GDEnemy2Objects2= [];
gdjs.PacManGameCode.GDEnemy2Objects3= [];
gdjs.PacManGameCode.GDEnemy2Objects4= [];
gdjs.PacManGameCode.GDEnemy3Objects1= [];
gdjs.PacManGameCode.GDEnemy3Objects2= [];
gdjs.PacManGameCode.GDEnemy3Objects3= [];
gdjs.PacManGameCode.GDEnemy3Objects4= [];
gdjs.PacManGameCode.GDWinTextObjects1= [];
gdjs.PacManGameCode.GDWinTextObjects2= [];
gdjs.PacManGameCode.GDWinTextObjects3= [];
gdjs.PacManGameCode.GDWinTextObjects4= [];
gdjs.PacManGameCode.GDoverObjects1= [];
gdjs.PacManGameCode.GDoverObjects2= [];
gdjs.PacManGameCode.GDoverObjects3= [];
gdjs.PacManGameCode.GDoverObjects4= [];
gdjs.PacManGameCode.GDwinnnObjects1= [];
gdjs.PacManGameCode.GDwinnnObjects2= [];
gdjs.PacManGameCode.GDwinnnObjects3= [];
gdjs.PacManGameCode.GDwinnnObjects4= [];
gdjs.PacManGameCode.GDDebugWinTextObjects1= [];
gdjs.PacManGameCode.GDDebugWinTextObjects2= [];
gdjs.PacManGameCode.GDDebugWinTextObjects3= [];
gdjs.PacManGameCode.GDDebugWinTextObjects4= [];


gdjs.PacManGameCode.mapOfGDgdjs_9546PacManGameCode_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.PacManGameCode.GDPlayerObjects1});
gdjs.PacManGameCode.mapOfGDgdjs_9546PacManGameCode_9546GDPelletObjects1Objects = Hashtable.newFrom({"Pellet": gdjs.PacManGameCode.GDPelletObjects1});
gdjs.PacManGameCode.mapOfGDgdjs_9546PacManGameCode_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.PacManGameCode.GDPlayerObjects1});
gdjs.PacManGameCode.mapOfGDgdjs_9546PacManGameCode_9546GDPowerPelletObjects1Objects = Hashtable.newFrom({"PowerPellet": gdjs.PacManGameCode.GDPowerPelletObjects1});
gdjs.PacManGameCode.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(2).getAsNumber() > 5);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).setBoolean(false);
}
{runtimeScene.getScene().getVariables().getFromIndex(2).setNumber(0);
}
}

}


};gdjs.PacManGameCode.mapOfGDgdjs_9546PacManGameCode_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.PacManGameCode.GDPlayerObjects1});
gdjs.PacManGameCode.mapOfGDgdjs_9546PacManGameCode_9546GDEnemyObjects1Objects = Hashtable.newFrom({"Enemy": gdjs.PacManGameCode.GDEnemyObjects1});
gdjs.PacManGameCode.mapOfGDgdjs_9546PacManGameCode_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.PacManGameCode.GDPlayerObjects1});
gdjs.PacManGameCode.mapOfGDgdjs_9546PacManGameCode_9546GDEnemy2Objects1Objects = Hashtable.newFrom({"Enemy2": gdjs.PacManGameCode.GDEnemy2Objects1});
gdjs.PacManGameCode.mapOfGDgdjs_9546PacManGameCode_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.PacManGameCode.GDPlayerObjects1});
gdjs.PacManGameCode.mapOfGDgdjs_9546PacManGameCode_9546GDEnemy3Objects1Objects = Hashtable.newFrom({"Enemy3": gdjs.PacManGameCode.GDEnemy3Objects1});
gdjs.PacManGameCode.mapOfGDgdjs_9546PacManGameCode_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.PacManGameCode.GDPlayerObjects1});
gdjs.PacManGameCode.mapOfGDgdjs_9546PacManGameCode_9546GDEnemyObjects1Objects = Hashtable.newFrom({"Enemy": gdjs.PacManGameCode.GDEnemyObjects1});
gdjs.PacManGameCode.mapOfGDgdjs_9546PacManGameCode_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.PacManGameCode.GDPlayerObjects1});
gdjs.PacManGameCode.mapOfGDgdjs_9546PacManGameCode_9546GDEnemy2Objects1Objects = Hashtable.newFrom({"Enemy2": gdjs.PacManGameCode.GDEnemy2Objects1});
gdjs.PacManGameCode.mapOfGDgdjs_9546PacManGameCode_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.PacManGameCode.GDPlayerObjects1});
gdjs.PacManGameCode.mapOfGDgdjs_9546PacManGameCode_9546GDEnemy3Objects1Objects = Hashtable.newFrom({"Enemy3": gdjs.PacManGameCode.GDEnemy3Objects1});
gdjs.PacManGameCode.eventsList1 = function(runtimeScene) {

{

gdjs.copyArray(gdjs.PacManGameCode.GDEnemyObjects2, gdjs.PacManGameCode.GDEnemyObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.PacManGameCode.GDEnemyObjects3.length;i<l;++i) {
    if ( gdjs.PacManGameCode.GDEnemyObjects3[i].getTimerElapsedTimeInSecondsOrNaN("ChaseTimer") > gdjs.randomFloatInRange(0.3, 0.7) ) {
        isConditionTrue_0 = true;
        gdjs.PacManGameCode.GDEnemyObjects3[k] = gdjs.PacManGameCode.GDEnemyObjects3[i];
        ++k;
    }
}
gdjs.PacManGameCode.GDEnemyObjects3.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.PacManGameCode.GDEnemyObjects3 */
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.PacManGameCode.GDPlayerObjects3);
{for(var i = 0, len = gdjs.PacManGameCode.GDEnemyObjects3.length ;i < len;++i) {
    gdjs.PacManGameCode.GDEnemyObjects3[i].getBehavior("Pathfinding").moveTo(runtimeScene, (( gdjs.PacManGameCode.GDPlayerObjects3.length === 0 ) ? 0 :gdjs.PacManGameCode.GDPlayerObjects3[0].getPointX("")) + gdjs.randomInRange(-(100), 100), (( gdjs.PacManGameCode.GDPlayerObjects3.length === 0 ) ? 0 :gdjs.PacManGameCode.GDPlayerObjects3[0].getPointY("")) + gdjs.randomInRange(-(100), 100));
}
}
{for(var i = 0, len = gdjs.PacManGameCode.GDEnemyObjects3.length ;i < len;++i) {
    gdjs.PacManGameCode.GDEnemyObjects3[i].resetTimer("ChaseTimer");
}
}
}

}


};gdjs.PacManGameCode.eventsList2 = function(runtimeScene) {

{

gdjs.copyArray(gdjs.PacManGameCode.GDEnemy2Objects2, gdjs.PacManGameCode.GDEnemy2Objects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.PacManGameCode.GDEnemy2Objects3.length;i<l;++i) {
    if ( gdjs.PacManGameCode.GDEnemy2Objects3[i].getTimerElapsedTimeInSecondsOrNaN("ChaseTimer") > gdjs.randomFloatInRange(0.3, 0.7) ) {
        isConditionTrue_0 = true;
        gdjs.PacManGameCode.GDEnemy2Objects3[k] = gdjs.PacManGameCode.GDEnemy2Objects3[i];
        ++k;
    }
}
gdjs.PacManGameCode.GDEnemy2Objects3.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.PacManGameCode.GDEnemy2Objects3 */
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.PacManGameCode.GDPlayerObjects3);
{for(var i = 0, len = gdjs.PacManGameCode.GDEnemy2Objects3.length ;i < len;++i) {
    gdjs.PacManGameCode.GDEnemy2Objects3[i].getBehavior("Pathfinding").moveTo(runtimeScene, (( gdjs.PacManGameCode.GDPlayerObjects3.length === 0 ) ? 0 :gdjs.PacManGameCode.GDPlayerObjects3[0].getPointX("")) + gdjs.randomInRange(-(100), 100), (( gdjs.PacManGameCode.GDPlayerObjects3.length === 0 ) ? 0 :gdjs.PacManGameCode.GDPlayerObjects3[0].getPointY("")) + gdjs.randomInRange(-(100), 100));
}
}
{for(var i = 0, len = gdjs.PacManGameCode.GDEnemy2Objects3.length ;i < len;++i) {
    gdjs.PacManGameCode.GDEnemy2Objects3[i].resetTimer("ChaseTimer");
}
}
}

}


};gdjs.PacManGameCode.eventsList3 = function(runtimeScene) {

{

gdjs.copyArray(gdjs.PacManGameCode.GDEnemy3Objects2, gdjs.PacManGameCode.GDEnemy3Objects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.PacManGameCode.GDEnemy3Objects3.length;i<l;++i) {
    if ( gdjs.PacManGameCode.GDEnemy3Objects3[i].getTimerElapsedTimeInSecondsOrNaN("ChaseTimer") > gdjs.randomFloatInRange(0.3, 0.7) ) {
        isConditionTrue_0 = true;
        gdjs.PacManGameCode.GDEnemy3Objects3[k] = gdjs.PacManGameCode.GDEnemy3Objects3[i];
        ++k;
    }
}
gdjs.PacManGameCode.GDEnemy3Objects3.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.PacManGameCode.GDEnemy3Objects3 */
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.PacManGameCode.GDPlayerObjects3);
{for(var i = 0, len = gdjs.PacManGameCode.GDEnemy3Objects3.length ;i < len;++i) {
    gdjs.PacManGameCode.GDEnemy3Objects3[i].getBehavior("Pathfinding").moveTo(runtimeScene, (( gdjs.PacManGameCode.GDPlayerObjects3.length === 0 ) ? 0 :gdjs.PacManGameCode.GDPlayerObjects3[0].getPointX("")) + gdjs.randomInRange(-(100), 100), (( gdjs.PacManGameCode.GDPlayerObjects3.length === 0 ) ? 0 :gdjs.PacManGameCode.GDPlayerObjects3[0].getPointY("")) + gdjs.randomInRange(-(100), 100));
}
}
{for(var i = 0, len = gdjs.PacManGameCode.GDEnemy3Objects3.length ;i < len;++i) {
    gdjs.PacManGameCode.GDEnemy3Objects3[i].resetTimer("ChaseTimer");
}
}
}

}


};gdjs.PacManGameCode.mapOfGDgdjs_9546PacManGameCode_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.PacManGameCode.GDPlayerObjects1});
gdjs.PacManGameCode.mapOfGDgdjs_9546PacManGameCode_9546GDWallObjects1Objects = Hashtable.newFrom({"Wall": gdjs.PacManGameCode.GDWallObjects1});
gdjs.PacManGameCode.mapOfGDgdjs_9546PacManGameCode_9546GDWallObjects1Objects = Hashtable.newFrom({"Wall": gdjs.PacManGameCode.GDWallObjects1});
gdjs.PacManGameCode.eventsList4 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("DebugWinText"), gdjs.PacManGameCode.GDDebugWinTextObjects1);
gdjs.copyArray(runtimeScene.getObjects("Enemy"), gdjs.PacManGameCode.GDEnemyObjects1);
gdjs.copyArray(runtimeScene.getObjects("Enemy2"), gdjs.PacManGameCode.GDEnemy2Objects1);
gdjs.copyArray(runtimeScene.getObjects("Enemy3"), gdjs.PacManGameCode.GDEnemy3Objects1);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.PacManGameCode.GDPlayerObjects1);
gdjs.copyArray(runtimeScene.getObjects("WinText"), gdjs.PacManGameCode.GDWinTextObjects1);
gdjs.copyArray(runtimeScene.getObjects("over"), gdjs.PacManGameCode.GDoverObjects1);
gdjs.copyArray(runtimeScene.getObjects("winnn"), gdjs.PacManGameCode.GDwinnnObjects1);
{for(var i = 0, len = gdjs.PacManGameCode.GDWinTextObjects1.length ;i < len;++i) {
    gdjs.PacManGameCode.GDWinTextObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.PacManGameCode.GDoverObjects1.length ;i < len;++i) {
    gdjs.PacManGameCode.GDoverObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.PacManGameCode.GDwinnnObjects1.length ;i < len;++i) {
    gdjs.PacManGameCode.GDwinnnObjects1[i].hide();
}
}
{gdjs.evtTools.camera.setCameraX(runtimeScene, 0, "", 0);
}
{gdjs.evtTools.camera.setCameraY(runtimeScene, 0, "", 0);
}
{gdjs.evtTools.camera.setCameraZoom(runtimeScene, 1, "", 0);
}
{for(var i = 0, len = gdjs.PacManGameCode.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.PacManGameCode.GDPlayerObjects1[i].activateBehavior("SmoothCamera", false);
}
}
{for(var i = 0, len = gdjs.PacManGameCode.GDEnemyObjects1.length ;i < len;++i) {
    gdjs.PacManGameCode.GDEnemyObjects1[i].resetTimer("ChaseTimer");
}
}
{for(var i = 0, len = gdjs.PacManGameCode.GDEnemy2Objects1.length ;i < len;++i) {
    gdjs.PacManGameCode.GDEnemy2Objects1[i].resetTimer("ChaseTimer");
}
}
{for(var i = 0, len = gdjs.PacManGameCode.GDEnemy3Objects1.length ;i < len;++i) {
    gdjs.PacManGameCode.GDEnemy3Objects1[i].resetTimer("ChaseTimer");
}
}
{for(var i = 0, len = gdjs.PacManGameCode.GDWinTextObjects1.length ;i < len;++i) {
    gdjs.PacManGameCode.GDWinTextObjects1[i].getBehavior("Opacity").setOpacity(0);
}
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "GameEndTimer");
}
{for(var i = 0, len = gdjs.PacManGameCode.GDDebugWinTextObjects1.length ;i < len;++i) {
    gdjs.PacManGameCode.GDDebugWinTextObjects1[i].getBehavior("Opacity").setOpacity(255);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Pellet"), gdjs.PacManGameCode.GDPelletObjects1);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.PacManGameCode.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.PacManGameCode.mapOfGDgdjs_9546PacManGameCode_9546GDPlayerObjects1Objects, gdjs.PacManGameCode.mapOfGDgdjs_9546PacManGameCode_9546GDPelletObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.PacManGameCode.GDPelletObjects1 */
{for(var i = 0, len = gdjs.PacManGameCode.GDPelletObjects1.length ;i < len;++i) {
    gdjs.PacManGameCode.GDPelletObjects1[i].deleteFromScene(runtimeScene);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(0).add(10);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.PacManGameCode.GDPlayerObjects1);
gdjs.copyArray(runtimeScene.getObjects("PowerPellet"), gdjs.PacManGameCode.GDPowerPelletObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.PacManGameCode.mapOfGDgdjs_9546PacManGameCode_9546GDPlayerObjects1Objects, gdjs.PacManGameCode.mapOfGDgdjs_9546PacManGameCode_9546GDPowerPelletObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Enemy"), gdjs.PacManGameCode.GDEnemyObjects1);
gdjs.copyArray(runtimeScene.getObjects("Enemy2"), gdjs.PacManGameCode.GDEnemy2Objects1);
gdjs.copyArray(runtimeScene.getObjects("Enemy3"), gdjs.PacManGameCode.GDEnemy3Objects1);
/* Reuse gdjs.PacManGameCode.GDPlayerObjects1 */
/* Reuse gdjs.PacManGameCode.GDPowerPelletObjects1 */
gdjs.copyArray(runtimeScene.getObjects("winnn"), gdjs.PacManGameCode.GDwinnnObjects1);
{for(var i = 0, len = gdjs.PacManGameCode.GDPowerPelletObjects1.length ;i < len;++i) {
    gdjs.PacManGameCode.GDPowerPelletObjects1[i].deleteFromScene(runtimeScene);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(0).add(50);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).setBoolean(true);
}
{runtimeScene.getScene().getVariables().getFromIndex(2).setNumber(0);
}
{for(var i = 0, len = gdjs.PacManGameCode.GDwinnnObjects1.length ;i < len;++i) {
    gdjs.PacManGameCode.GDwinnnObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.PacManGameCode.GDwinnnObjects1.length ;i < len;++i) {
    gdjs.PacManGameCode.GDwinnnObjects1[i].setZOrder(999);
}
}
{for(var i = 0, len = gdjs.PacManGameCode.GDwinnnObjects1.length ;i < len;++i) {
    gdjs.PacManGameCode.GDwinnnObjects1[i].getBehavior("Opacity").setOpacity(255);
}
}
{for(var i = 0, len = gdjs.PacManGameCode.GDwinnnObjects1.length ;i < len;++i) {
    gdjs.PacManGameCode.GDwinnnObjects1[i].getBehavior("Scale").setScaleX(1);
}
}
{for(var i = 0, len = gdjs.PacManGameCode.GDwinnnObjects1.length ;i < len;++i) {
    gdjs.PacManGameCode.GDwinnnObjects1[i].getBehavior("Scale").setScaleY(1);
}
}
{for(var i = 0, len = gdjs.PacManGameCode.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.PacManGameCode.GDPlayerObjects1[i].activateBehavior("TopDownMovement", false);
}
}
{for(var i = 0, len = gdjs.PacManGameCode.GDEnemyObjects1.length ;i < len;++i) {
    gdjs.PacManGameCode.GDEnemyObjects1[i].activateBehavior("Pathfinding", false);
}
}
{for(var i = 0, len = gdjs.PacManGameCode.GDEnemy2Objects1.length ;i < len;++i) {
    gdjs.PacManGameCode.GDEnemy2Objects1[i].activateBehavior("Pathfinding", false);
}
}
{for(var i = 0, len = gdjs.PacManGameCode.GDEnemy3Objects1.length ;i < len;++i) {
    gdjs.PacManGameCode.GDEnemy3Objects1[i].activateBehavior("Pathfinding", false);
}
}
{gdjs.evtTools.runtimeScene.setTimeScale(runtimeScene, 0);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = !runtimeScene.getScene().getVariables().getFromIndex(1).getAsBoolean();
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(2).add(gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene));
}

{ //Subevents
gdjs.PacManGameCode.eventsList0(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Enemy"), gdjs.PacManGameCode.GDEnemyObjects1);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.PacManGameCode.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.PacManGameCode.mapOfGDgdjs_9546PacManGameCode_9546GDPlayerObjects1Objects, gdjs.PacManGameCode.mapOfGDgdjs_9546PacManGameCode_9546GDEnemyObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = !runtimeScene.getScene().getVariables().getFromIndex(1).getAsBoolean();
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.PacManGameCode.GDEnemyObjects1 */
{for(var i = 0, len = gdjs.PacManGameCode.GDEnemyObjects1.length ;i < len;++i) {
    gdjs.PacManGameCode.GDEnemyObjects1[i].deleteFromScene(runtimeScene);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(0).add(100);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Enemy2"), gdjs.PacManGameCode.GDEnemy2Objects1);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.PacManGameCode.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.PacManGameCode.mapOfGDgdjs_9546PacManGameCode_9546GDPlayerObjects1Objects, gdjs.PacManGameCode.mapOfGDgdjs_9546PacManGameCode_9546GDEnemy2Objects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = !runtimeScene.getScene().getVariables().getFromIndex(1).getAsBoolean();
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.PacManGameCode.GDEnemy2Objects1 */
{for(var i = 0, len = gdjs.PacManGameCode.GDEnemy2Objects1.length ;i < len;++i) {
    gdjs.PacManGameCode.GDEnemy2Objects1[i].deleteFromScene(runtimeScene);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(0).add(100);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Enemy3"), gdjs.PacManGameCode.GDEnemy3Objects1);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.PacManGameCode.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.PacManGameCode.mapOfGDgdjs_9546PacManGameCode_9546GDPlayerObjects1Objects, gdjs.PacManGameCode.mapOfGDgdjs_9546PacManGameCode_9546GDEnemy3Objects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = !runtimeScene.getScene().getVariables().getFromIndex(1).getAsBoolean();
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.PacManGameCode.GDEnemy3Objects1 */
{for(var i = 0, len = gdjs.PacManGameCode.GDEnemy3Objects1.length ;i < len;++i) {
    gdjs.PacManGameCode.GDEnemy3Objects1[i].deleteFromScene(runtimeScene);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(0).add(100);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Enemy"), gdjs.PacManGameCode.GDEnemyObjects1);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.PacManGameCode.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.PacManGameCode.mapOfGDgdjs_9546PacManGameCode_9546GDPlayerObjects1Objects, gdjs.PacManGameCode.mapOfGDgdjs_9546PacManGameCode_9546GDEnemyObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = !runtimeScene.getScene().getVariables().getFromIndex(1).getAsBoolean();
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.PacManGameCode.GDPlayerObjects1 */
gdjs.copyArray(runtimeScene.getObjects("over"), gdjs.PacManGameCode.GDoverObjects1);
{for(var i = 0, len = gdjs.PacManGameCode.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.PacManGameCode.GDPlayerObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.PacManGameCode.GDoverObjects1.length ;i < len;++i) {
    gdjs.PacManGameCode.GDoverObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.PacManGameCode.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.PacManGameCode.GDPlayerObjects1[i].activateBehavior("SmoothCamera", false);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Enemy2"), gdjs.PacManGameCode.GDEnemy2Objects1);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.PacManGameCode.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.PacManGameCode.mapOfGDgdjs_9546PacManGameCode_9546GDPlayerObjects1Objects, gdjs.PacManGameCode.mapOfGDgdjs_9546PacManGameCode_9546GDEnemy2Objects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = !runtimeScene.getScene().getVariables().getFromIndex(1).getAsBoolean();
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.PacManGameCode.GDPlayerObjects1 */
gdjs.copyArray(runtimeScene.getObjects("over"), gdjs.PacManGameCode.GDoverObjects1);
{for(var i = 0, len = gdjs.PacManGameCode.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.PacManGameCode.GDPlayerObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.PacManGameCode.GDoverObjects1.length ;i < len;++i) {
    gdjs.PacManGameCode.GDoverObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.PacManGameCode.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.PacManGameCode.GDPlayerObjects1[i].activateBehavior("SmoothCamera", false);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Enemy3"), gdjs.PacManGameCode.GDEnemy3Objects1);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.PacManGameCode.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.PacManGameCode.mapOfGDgdjs_9546PacManGameCode_9546GDPlayerObjects1Objects, gdjs.PacManGameCode.mapOfGDgdjs_9546PacManGameCode_9546GDEnemy3Objects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = !runtimeScene.getScene().getVariables().getFromIndex(1).getAsBoolean();
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.PacManGameCode.GDPlayerObjects1 */
gdjs.copyArray(runtimeScene.getObjects("over"), gdjs.PacManGameCode.GDoverObjects1);
{for(var i = 0, len = gdjs.PacManGameCode.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.PacManGameCode.GDPlayerObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.PacManGameCode.GDoverObjects1.length ;i < len;++i) {
    gdjs.PacManGameCode.GDoverObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.PacManGameCode.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.PacManGameCode.GDPlayerObjects1[i].activateBehavior("SmoothCamera", false);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Enemy"), gdjs.PacManGameCode.GDEnemyObjects1);

for (gdjs.PacManGameCode.forEachIndex2 = 0;gdjs.PacManGameCode.forEachIndex2 < gdjs.PacManGameCode.GDEnemyObjects1.length;++gdjs.PacManGameCode.forEachIndex2) {
gdjs.PacManGameCode.GDEnemyObjects2.length = 0;


gdjs.PacManGameCode.forEachTemporary2 = gdjs.PacManGameCode.GDEnemyObjects1[gdjs.PacManGameCode.forEachIndex2];
gdjs.PacManGameCode.GDEnemyObjects2.push(gdjs.PacManGameCode.forEachTemporary2);
let isConditionTrue_0 = false;
if (true) {

{ //Subevents: 
gdjs.PacManGameCode.eventsList1(runtimeScene);} //Subevents end.
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Enemy2"), gdjs.PacManGameCode.GDEnemy2Objects1);

for (gdjs.PacManGameCode.forEachIndex2 = 0;gdjs.PacManGameCode.forEachIndex2 < gdjs.PacManGameCode.GDEnemy2Objects1.length;++gdjs.PacManGameCode.forEachIndex2) {
gdjs.PacManGameCode.GDEnemy2Objects2.length = 0;


gdjs.PacManGameCode.forEachTemporary2 = gdjs.PacManGameCode.GDEnemy2Objects1[gdjs.PacManGameCode.forEachIndex2];
gdjs.PacManGameCode.GDEnemy2Objects2.push(gdjs.PacManGameCode.forEachTemporary2);
let isConditionTrue_0 = false;
if (true) {

{ //Subevents: 
gdjs.PacManGameCode.eventsList2(runtimeScene);} //Subevents end.
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Enemy3"), gdjs.PacManGameCode.GDEnemy3Objects1);

for (gdjs.PacManGameCode.forEachIndex2 = 0;gdjs.PacManGameCode.forEachIndex2 < gdjs.PacManGameCode.GDEnemy3Objects1.length;++gdjs.PacManGameCode.forEachIndex2) {
gdjs.PacManGameCode.GDEnemy3Objects2.length = 0;


gdjs.PacManGameCode.forEachTemporary2 = gdjs.PacManGameCode.GDEnemy3Objects1[gdjs.PacManGameCode.forEachIndex2];
gdjs.PacManGameCode.GDEnemy3Objects2.push(gdjs.PacManGameCode.forEachTemporary2);
let isConditionTrue_0 = false;
if (true) {

{ //Subevents: 
gdjs.PacManGameCode.eventsList3(runtimeScene);} //Subevents end.
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("ScoreText"), gdjs.PacManGameCode.GDScoreTextObjects1);
{for(var i = 0, len = gdjs.PacManGameCode.GDScoreTextObjects1.length ;i < len;++i) {
    gdjs.PacManGameCode.GDScoreTextObjects1[i].getBehavior("Text").setText("Score: " + gdjs.evtTools.common.toString(runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber()));
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.PacManGameCode.GDPlayerObjects1);
gdjs.copyArray(runtimeScene.getObjects("Wall"), gdjs.PacManGameCode.GDWallObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.PacManGameCode.mapOfGDgdjs_9546PacManGameCode_9546GDPlayerObjects1Objects, gdjs.PacManGameCode.mapOfGDgdjs_9546PacManGameCode_9546GDWallObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.PacManGameCode.GDPlayerObjects1 */
/* Reuse gdjs.PacManGameCode.GDWallObjects1 */
{for(var i = 0, len = gdjs.PacManGameCode.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.PacManGameCode.GDPlayerObjects1[i].separateFromObjectsList(gdjs.PacManGameCode.mapOfGDgdjs_9546PacManGameCode_9546GDWallObjects1Objects, false);
}
}
}

}


};

gdjs.PacManGameCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.PacManGameCode.GDPlayerObjects1.length = 0;
gdjs.PacManGameCode.GDPlayerObjects2.length = 0;
gdjs.PacManGameCode.GDPlayerObjects3.length = 0;
gdjs.PacManGameCode.GDPlayerObjects4.length = 0;
gdjs.PacManGameCode.GDPelletObjects1.length = 0;
gdjs.PacManGameCode.GDPelletObjects2.length = 0;
gdjs.PacManGameCode.GDPelletObjects3.length = 0;
gdjs.PacManGameCode.GDPelletObjects4.length = 0;
gdjs.PacManGameCode.GDWallObjects1.length = 0;
gdjs.PacManGameCode.GDWallObjects2.length = 0;
gdjs.PacManGameCode.GDWallObjects3.length = 0;
gdjs.PacManGameCode.GDWallObjects4.length = 0;
gdjs.PacManGameCode.GDScoreTextObjects1.length = 0;
gdjs.PacManGameCode.GDScoreTextObjects2.length = 0;
gdjs.PacManGameCode.GDScoreTextObjects3.length = 0;
gdjs.PacManGameCode.GDScoreTextObjects4.length = 0;
gdjs.PacManGameCode.GDBackgroundObjects1.length = 0;
gdjs.PacManGameCode.GDBackgroundObjects2.length = 0;
gdjs.PacManGameCode.GDBackgroundObjects3.length = 0;
gdjs.PacManGameCode.GDBackgroundObjects4.length = 0;
gdjs.PacManGameCode.GDPowerPelletObjects1.length = 0;
gdjs.PacManGameCode.GDPowerPelletObjects2.length = 0;
gdjs.PacManGameCode.GDPowerPelletObjects3.length = 0;
gdjs.PacManGameCode.GDPowerPelletObjects4.length = 0;
gdjs.PacManGameCode.GDEnemyObjects1.length = 0;
gdjs.PacManGameCode.GDEnemyObjects2.length = 0;
gdjs.PacManGameCode.GDEnemyObjects3.length = 0;
gdjs.PacManGameCode.GDEnemyObjects4.length = 0;
gdjs.PacManGameCode.GDEnemy2Objects1.length = 0;
gdjs.PacManGameCode.GDEnemy2Objects2.length = 0;
gdjs.PacManGameCode.GDEnemy2Objects3.length = 0;
gdjs.PacManGameCode.GDEnemy2Objects4.length = 0;
gdjs.PacManGameCode.GDEnemy3Objects1.length = 0;
gdjs.PacManGameCode.GDEnemy3Objects2.length = 0;
gdjs.PacManGameCode.GDEnemy3Objects3.length = 0;
gdjs.PacManGameCode.GDEnemy3Objects4.length = 0;
gdjs.PacManGameCode.GDWinTextObjects1.length = 0;
gdjs.PacManGameCode.GDWinTextObjects2.length = 0;
gdjs.PacManGameCode.GDWinTextObjects3.length = 0;
gdjs.PacManGameCode.GDWinTextObjects4.length = 0;
gdjs.PacManGameCode.GDoverObjects1.length = 0;
gdjs.PacManGameCode.GDoverObjects2.length = 0;
gdjs.PacManGameCode.GDoverObjects3.length = 0;
gdjs.PacManGameCode.GDoverObjects4.length = 0;
gdjs.PacManGameCode.GDwinnnObjects1.length = 0;
gdjs.PacManGameCode.GDwinnnObjects2.length = 0;
gdjs.PacManGameCode.GDwinnnObjects3.length = 0;
gdjs.PacManGameCode.GDwinnnObjects4.length = 0;
gdjs.PacManGameCode.GDDebugWinTextObjects1.length = 0;
gdjs.PacManGameCode.GDDebugWinTextObjects2.length = 0;
gdjs.PacManGameCode.GDDebugWinTextObjects3.length = 0;
gdjs.PacManGameCode.GDDebugWinTextObjects4.length = 0;

gdjs.PacManGameCode.eventsList4(runtimeScene);
gdjs.PacManGameCode.GDPlayerObjects1.length = 0;
gdjs.PacManGameCode.GDPlayerObjects2.length = 0;
gdjs.PacManGameCode.GDPlayerObjects3.length = 0;
gdjs.PacManGameCode.GDPlayerObjects4.length = 0;
gdjs.PacManGameCode.GDPelletObjects1.length = 0;
gdjs.PacManGameCode.GDPelletObjects2.length = 0;
gdjs.PacManGameCode.GDPelletObjects3.length = 0;
gdjs.PacManGameCode.GDPelletObjects4.length = 0;
gdjs.PacManGameCode.GDWallObjects1.length = 0;
gdjs.PacManGameCode.GDWallObjects2.length = 0;
gdjs.PacManGameCode.GDWallObjects3.length = 0;
gdjs.PacManGameCode.GDWallObjects4.length = 0;
gdjs.PacManGameCode.GDScoreTextObjects1.length = 0;
gdjs.PacManGameCode.GDScoreTextObjects2.length = 0;
gdjs.PacManGameCode.GDScoreTextObjects3.length = 0;
gdjs.PacManGameCode.GDScoreTextObjects4.length = 0;
gdjs.PacManGameCode.GDBackgroundObjects1.length = 0;
gdjs.PacManGameCode.GDBackgroundObjects2.length = 0;
gdjs.PacManGameCode.GDBackgroundObjects3.length = 0;
gdjs.PacManGameCode.GDBackgroundObjects4.length = 0;
gdjs.PacManGameCode.GDPowerPelletObjects1.length = 0;
gdjs.PacManGameCode.GDPowerPelletObjects2.length = 0;
gdjs.PacManGameCode.GDPowerPelletObjects3.length = 0;
gdjs.PacManGameCode.GDPowerPelletObjects4.length = 0;
gdjs.PacManGameCode.GDEnemyObjects1.length = 0;
gdjs.PacManGameCode.GDEnemyObjects2.length = 0;
gdjs.PacManGameCode.GDEnemyObjects3.length = 0;
gdjs.PacManGameCode.GDEnemyObjects4.length = 0;
gdjs.PacManGameCode.GDEnemy2Objects1.length = 0;
gdjs.PacManGameCode.GDEnemy2Objects2.length = 0;
gdjs.PacManGameCode.GDEnemy2Objects3.length = 0;
gdjs.PacManGameCode.GDEnemy2Objects4.length = 0;
gdjs.PacManGameCode.GDEnemy3Objects1.length = 0;
gdjs.PacManGameCode.GDEnemy3Objects2.length = 0;
gdjs.PacManGameCode.GDEnemy3Objects3.length = 0;
gdjs.PacManGameCode.GDEnemy3Objects4.length = 0;
gdjs.PacManGameCode.GDWinTextObjects1.length = 0;
gdjs.PacManGameCode.GDWinTextObjects2.length = 0;
gdjs.PacManGameCode.GDWinTextObjects3.length = 0;
gdjs.PacManGameCode.GDWinTextObjects4.length = 0;
gdjs.PacManGameCode.GDoverObjects1.length = 0;
gdjs.PacManGameCode.GDoverObjects2.length = 0;
gdjs.PacManGameCode.GDoverObjects3.length = 0;
gdjs.PacManGameCode.GDoverObjects4.length = 0;
gdjs.PacManGameCode.GDwinnnObjects1.length = 0;
gdjs.PacManGameCode.GDwinnnObjects2.length = 0;
gdjs.PacManGameCode.GDwinnnObjects3.length = 0;
gdjs.PacManGameCode.GDwinnnObjects4.length = 0;
gdjs.PacManGameCode.GDDebugWinTextObjects1.length = 0;
gdjs.PacManGameCode.GDDebugWinTextObjects2.length = 0;
gdjs.PacManGameCode.GDDebugWinTextObjects3.length = 0;
gdjs.PacManGameCode.GDDebugWinTextObjects4.length = 0;


return;

}

gdjs['PacManGameCode'] = gdjs.PacManGameCode;
