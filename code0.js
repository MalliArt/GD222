gdjs._1091_10881Code = {};
gdjs._1091_10881Code.localVariables = [];
gdjs._1091_10881Code.idToCallbackMap = new Map();
gdjs._1091_10881Code.GDNewSpriteObjects1= [];
gdjs._1091_10881Code.GDNewSpriteObjects2= [];
gdjs._1091_10881Code.GDMovingBlockObjects1= [];
gdjs._1091_10881Code.GDMovingBlockObjects2= [];
gdjs._1091_10881Code.GDNewSprite4Objects1= [];
gdjs._1091_10881Code.GDNewSprite4Objects2= [];
gdjs._1091_10881Code.GDNewSprite5Objects1= [];
gdjs._1091_10881Code.GDNewSprite5Objects2= [];
gdjs._1091_10881Code.GDNewSprite6Objects1= [];
gdjs._1091_10881Code.GDNewSprite6Objects2= [];
gdjs._1091_10881Code.GDNewSprite7Objects1= [];
gdjs._1091_10881Code.GDNewSprite7Objects2= [];
gdjs._1091_10881Code.GDDoorObjects1= [];
gdjs._1091_10881Code.GDDoorObjects2= [];
gdjs._1091_10881Code.GDPlayerObjects1= [];
gdjs._1091_10881Code.GDPlayerObjects2= [];
gdjs._1091_10881Code.GDCoinObjects1= [];
gdjs._1091_10881Code.GDCoinObjects2= [];
gdjs._1091_10881Code.GDCoinTextObjects1= [];
gdjs._1091_10881Code.GDCoinTextObjects2= [];
gdjs._1091_10881Code.GDNewSprite2Objects1= [];
gdjs._1091_10881Code.GDNewSprite2Objects2= [];
gdjs._1091_10881Code.GDNewSprite9Objects1= [];
gdjs._1091_10881Code.GDNewSprite9Objects2= [];
gdjs._1091_10881Code.GDBugObjects1= [];
gdjs._1091_10881Code.GDBugObjects2= [];
gdjs._1091_10881Code.GDLeftObjects1= [];
gdjs._1091_10881Code.GDLeftObjects2= [];
gdjs._1091_10881Code.GDRightObjects1= [];
gdjs._1091_10881Code.GDRightObjects2= [];


gdjs._1091_10881Code.eventsList0 = function(runtimeScene) {

{

/* Reuse gdjs._1091_10881Code.GDPlayerObjects1 */

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs._1091_10881Code.GDPlayerObjects1.length;i<l;++i) {
    if ( gdjs._1091_10881Code.GDPlayerObjects1[i].getBehavior("PlatformerObject").isJumping() ) {
        isConditionTrue_0 = true;
        gdjs._1091_10881Code.GDPlayerObjects1[k] = gdjs._1091_10881Code.GDPlayerObjects1[i];
        ++k;
    }
}
gdjs._1091_10881Code.GDPlayerObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs._1091_10881Code.GDPlayerObjects1 */
{for(var i = 0, len = gdjs._1091_10881Code.GDPlayerObjects1.length ;i < len;++i) {
    gdjs._1091_10881Code.GDPlayerObjects1[i].getBehavior("Animation").setAnimationName("Jump");
}
}
}

}


};gdjs._1091_10881Code.mapOfGDgdjs_9546_95951091_959510881Code_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs._1091_10881Code.GDPlayerObjects1});
gdjs._1091_10881Code.mapOfGDgdjs_9546_95951091_959510881Code_9546GDNewSprite9Objects1Objects = Hashtable.newFrom({"NewSprite9": gdjs._1091_10881Code.GDNewSprite9Objects1});
gdjs._1091_10881Code.asyncCallback11324980 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs._1091_10881Code.localVariables);
gdjs.copyArray(asyncObjectsList.getObjects("Player"), gdjs._1091_10881Code.GDPlayerObjects2);

{for(var i = 0, len = gdjs._1091_10881Code.GDPlayerObjects2.length ;i < len;++i) {
    gdjs._1091_10881Code.GDPlayerObjects2[i].setPosition(49,588);
}
}
gdjs._1091_10881Code.localVariables.length = 0;
}
gdjs._1091_10881Code.idToCallbackMap.set(11324980, gdjs._1091_10881Code.asyncCallback11324980);
gdjs._1091_10881Code.eventsList1 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs._1091_10881Code.localVariables);
for (const obj of gdjs._1091_10881Code.GDPlayerObjects1) asyncObjectsList.addObject("Player", obj);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(1), (runtimeScene) => (gdjs._1091_10881Code.asyncCallback11324980(runtimeScene, asyncObjectsList)), 11324980, asyncObjectsList);
}
}

}


};gdjs._1091_10881Code.mapOfGDgdjs_9546_95951091_959510881Code_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs._1091_10881Code.GDPlayerObjects1});
gdjs._1091_10881Code.mapOfGDgdjs_9546_95951091_959510881Code_9546GDCoinObjects1Objects = Hashtable.newFrom({"Coin": gdjs._1091_10881Code.GDCoinObjects1});
gdjs._1091_10881Code.mapOfGDgdjs_9546_95951091_959510881Code_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs._1091_10881Code.GDPlayerObjects1});
gdjs._1091_10881Code.mapOfGDgdjs_9546_95951091_959510881Code_9546GDDoorObjects1Objects = Hashtable.newFrom({"Door": gdjs._1091_10881Code.GDDoorObjects1});
gdjs._1091_10881Code.mapOfGDgdjs_9546_95951091_959510881Code_9546GDBugObjects1Objects = Hashtable.newFrom({"Bug": gdjs._1091_10881Code.GDBugObjects1});
gdjs._1091_10881Code.mapOfGDgdjs_9546_95951091_959510881Code_9546GDLeftObjects1Objects = Hashtable.newFrom({"Left": gdjs._1091_10881Code.GDLeftObjects1});
gdjs._1091_10881Code.mapOfGDgdjs_9546_95951091_959510881Code_9546GDBugObjects1Objects = Hashtable.newFrom({"Bug": gdjs._1091_10881Code.GDBugObjects1});
gdjs._1091_10881Code.mapOfGDgdjs_9546_95951091_959510881Code_9546GDRightObjects1Objects = Hashtable.newFrom({"Right": gdjs._1091_10881Code.GDRightObjects1});
gdjs._1091_10881Code.eventsList2 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs._1091_10881Code.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs._1091_10881Code.GDPlayerObjects1.length;i<l;++i) {
    if ( gdjs._1091_10881Code.GDPlayerObjects1[i].getBehavior("PlatformerObject").isMovingEvenALittle() ) {
        isConditionTrue_0 = true;
        gdjs._1091_10881Code.GDPlayerObjects1[k] = gdjs._1091_10881Code.GDPlayerObjects1[i];
        ++k;
    }
}
gdjs._1091_10881Code.GDPlayerObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs._1091_10881Code.GDPlayerObjects1 */
{for(var i = 0, len = gdjs._1091_10881Code.GDPlayerObjects1.length ;i < len;++i) {
    gdjs._1091_10881Code.GDPlayerObjects1[i].getBehavior("Animation").setAnimationIndex(0);
}
}

{ //Subevents
gdjs._1091_10881Code.eventsList0(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs._1091_10881Code.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs._1091_10881Code.GDPlayerObjects1.length;i<l;++i) {
    if ( !(gdjs._1091_10881Code.GDPlayerObjects1[i].getBehavior("PlatformerObject").isMovingEvenALittle()) ) {
        isConditionTrue_0 = true;
        gdjs._1091_10881Code.GDPlayerObjects1[k] = gdjs._1091_10881Code.GDPlayerObjects1[i];
        ++k;
    }
}
gdjs._1091_10881Code.GDPlayerObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs._1091_10881Code.GDPlayerObjects1 */
{for(var i = 0, len = gdjs._1091_10881Code.GDPlayerObjects1.length ;i < len;++i) {
    gdjs._1091_10881Code.GDPlayerObjects1[i].getBehavior("Animation").setAnimationIndex(1);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs._1091_10881Code.GDPlayerObjects1);
{for(var i = 0, len = gdjs._1091_10881Code.GDPlayerObjects1.length ;i < len;++i) {
    gdjs._1091_10881Code.GDPlayerObjects1[i].getBehavior("Flippable").flipX(false);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Right");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs._1091_10881Code.GDPlayerObjects1);
{for(var i = 0, len = gdjs._1091_10881Code.GDPlayerObjects1.length ;i < len;++i) {
    gdjs._1091_10881Code.GDPlayerObjects1[i].getBehavior("Flippable").flipX(true);
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs._1091_10881Code.GDPlayerObjects1);
{gdjs.evtTools.camera.centerCamera(runtimeScene, (gdjs._1091_10881Code.GDPlayerObjects1.length !== 0 ? gdjs._1091_10881Code.GDPlayerObjects1[0] : null), true, "", 0);
}
{gdjs.evtTools.camera.clampCamera(runtimeScene, 0, 0, 1000000, 700, "", 0);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("NewSprite9"), gdjs._1091_10881Code.GDNewSprite9Objects1);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs._1091_10881Code.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs._1091_10881Code.mapOfGDgdjs_9546_95951091_959510881Code_9546GDPlayerObjects1Objects, gdjs._1091_10881Code.mapOfGDgdjs_9546_95951091_959510881Code_9546GDNewSprite9Objects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs._1091_10881Code.GDPlayerObjects1.length;i<l;++i) {
    if ( !(gdjs._1091_10881Code.GDPlayerObjects1[i].getBehavior("Health").IsDamageCooldownActive(null)) ) {
        isConditionTrue_0 = true;
        gdjs._1091_10881Code.GDPlayerObjects1[k] = gdjs._1091_10881Code.GDPlayerObjects1[i];
        ++k;
    }
}
gdjs._1091_10881Code.GDPlayerObjects1.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs._1091_10881Code.GDPlayerObjects1 */
{for(var i = 0, len = gdjs._1091_10881Code.GDPlayerObjects1.length ;i < len;++i) {
    gdjs._1091_10881Code.GDPlayerObjects1[i].getBehavior("Health").Hit(10, true, true, null);
}
}
{for(var i = 0, len = gdjs._1091_10881Code.GDPlayerObjects1.length ;i < len;++i) {
    gdjs._1091_10881Code.GDPlayerObjects1[i].getBehavior("Health").TriggerDamageCooldown(null);
}
}
{for(var i = 0, len = gdjs._1091_10881Code.GDPlayerObjects1.length ;i < len;++i) {
    gdjs._1091_10881Code.GDPlayerObjects1[i].getBehavior("Animation").setAnimationName("Jump");
}
}

{ //Subevents
gdjs._1091_10881Code.eventsList1(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs._1091_10881Code.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs._1091_10881Code.GDPlayerObjects1.length;i<l;++i) {
    if ( gdjs._1091_10881Code.GDPlayerObjects1[i].getBehavior("Animation").hasAnimationEnded() ) {
        isConditionTrue_0 = true;
        gdjs._1091_10881Code.GDPlayerObjects1[k] = gdjs._1091_10881Code.GDPlayerObjects1[i];
        ++k;
    }
}
gdjs._1091_10881Code.GDPlayerObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs._1091_10881Code.GDPlayerObjects1 */
{for(var i = 0, len = gdjs._1091_10881Code.GDPlayerObjects1.length ;i < len;++i) {
    gdjs._1091_10881Code.GDPlayerObjects1[i].getBehavior("Animation").setAnimationIndex(1);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Coin"), gdjs._1091_10881Code.GDCoinObjects1);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs._1091_10881Code.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs._1091_10881Code.mapOfGDgdjs_9546_95951091_959510881Code_9546GDPlayerObjects1Objects, gdjs._1091_10881Code.mapOfGDgdjs_9546_95951091_959510881Code_9546GDCoinObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs._1091_10881Code.GDCoinObjects1 */
gdjs.copyArray(runtimeScene.getObjects("CoinText"), gdjs._1091_10881Code.GDCoinTextObjects1);
{for(var i = 0, len = gdjs._1091_10881Code.GDCoinObjects1.length ;i < len;++i) {
    gdjs._1091_10881Code.GDCoinObjects1[i].deleteFromScene(runtimeScene);
}
}
{runtimeScene.getGame().getVariables().getFromIndex(0).setNumber(1);
}
{for(var i = 0, len = gdjs._1091_10881Code.GDCoinTextObjects1.length ;i < len;++i) {
    gdjs._1091_10881Code.GDCoinTextObjects1[i].getBehavior("Text").setText(gdjs.evtTools.common.toString(runtimeScene.getGame().getVariables().getFromIndex(0).getAsNumber()));
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Door"), gdjs._1091_10881Code.GDDoorObjects1);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs._1091_10881Code.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs._1091_10881Code.mapOfGDgdjs_9546_95951091_959510881Code_9546GDPlayerObjects1Objects, gdjs._1091_10881Code.mapOfGDgdjs_9546_95951091_959510881Code_9546GDDoorObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.pushScene(runtimeScene, "ур2");
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Bug"), gdjs._1091_10881Code.GDBugObjects1);
gdjs.copyArray(runtimeScene.getObjects("Left"), gdjs._1091_10881Code.GDLeftObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs._1091_10881Code.mapOfGDgdjs_9546_95951091_959510881Code_9546GDBugObjects1Objects, gdjs._1091_10881Code.mapOfGDgdjs_9546_95951091_959510881Code_9546GDLeftObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs._1091_10881Code.GDBugObjects1 */
/* Reuse gdjs._1091_10881Code.GDLeftObjects1 */
{for(var i = 0, len = gdjs._1091_10881Code.GDBugObjects1.length ;i < len;++i) {
    gdjs._1091_10881Code.GDBugObjects1[i].returnVariable(gdjs._1091_10881Code.GDBugObjects1[i].getVariables().getFromIndex(0)).setString("left");
}
}
{for(var i = 0, len = gdjs._1091_10881Code.GDBugObjects1.length ;i < len;++i) {
    gdjs._1091_10881Code.GDBugObjects1[i].addForceTowardObject((gdjs._1091_10881Code.GDLeftObjects1.length !== 0 ? gdjs._1091_10881Code.GDLeftObjects1[0] : null), 100, 0);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Bug"), gdjs._1091_10881Code.GDBugObjects1);
gdjs.copyArray(runtimeScene.getObjects("Right"), gdjs._1091_10881Code.GDRightObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs._1091_10881Code.mapOfGDgdjs_9546_95951091_959510881Code_9546GDBugObjects1Objects, gdjs._1091_10881Code.mapOfGDgdjs_9546_95951091_959510881Code_9546GDRightObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs._1091_10881Code.GDBugObjects1 */
/* Reuse gdjs._1091_10881Code.GDRightObjects1 */
{for(var i = 0, len = gdjs._1091_10881Code.GDBugObjects1.length ;i < len;++i) {
    gdjs._1091_10881Code.GDBugObjects1[i].returnVariable(gdjs._1091_10881Code.GDBugObjects1[i].getVariables().getFromIndex(0)).setString("Right");
}
}
{for(var i = 0, len = gdjs._1091_10881Code.GDBugObjects1.length ;i < len;++i) {
    gdjs._1091_10881Code.GDBugObjects1[i].addForceTowardObject((gdjs._1091_10881Code.GDRightObjects1.length !== 0 ? gdjs._1091_10881Code.GDRightObjects1[0] : null), 100, 0);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs._1091_10881Code.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs._1091_10881Code.GDPlayerObjects1.length;i<l;++i) {
    if ( gdjs._1091_10881Code.GDPlayerObjects1[i].getY() >= 88 ) {
        isConditionTrue_0 = true;
        gdjs._1091_10881Code.GDPlayerObjects1[k] = gdjs._1091_10881Code.GDPlayerObjects1[i];
        ++k;
    }
}
gdjs._1091_10881Code.GDPlayerObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs._1091_10881Code.GDPlayerObjects1 */
{for(var i = 0, len = gdjs._1091_10881Code.GDPlayerObjects1.length ;i < len;++i) {
    gdjs._1091_10881Code.GDPlayerObjects1[i].setPosition(50,544);
}
}
}

}


};

gdjs._1091_10881Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs._1091_10881Code.GDNewSpriteObjects1.length = 0;
gdjs._1091_10881Code.GDNewSpriteObjects2.length = 0;
gdjs._1091_10881Code.GDMovingBlockObjects1.length = 0;
gdjs._1091_10881Code.GDMovingBlockObjects2.length = 0;
gdjs._1091_10881Code.GDNewSprite4Objects1.length = 0;
gdjs._1091_10881Code.GDNewSprite4Objects2.length = 0;
gdjs._1091_10881Code.GDNewSprite5Objects1.length = 0;
gdjs._1091_10881Code.GDNewSprite5Objects2.length = 0;
gdjs._1091_10881Code.GDNewSprite6Objects1.length = 0;
gdjs._1091_10881Code.GDNewSprite6Objects2.length = 0;
gdjs._1091_10881Code.GDNewSprite7Objects1.length = 0;
gdjs._1091_10881Code.GDNewSprite7Objects2.length = 0;
gdjs._1091_10881Code.GDDoorObjects1.length = 0;
gdjs._1091_10881Code.GDDoorObjects2.length = 0;
gdjs._1091_10881Code.GDPlayerObjects1.length = 0;
gdjs._1091_10881Code.GDPlayerObjects2.length = 0;
gdjs._1091_10881Code.GDCoinObjects1.length = 0;
gdjs._1091_10881Code.GDCoinObjects2.length = 0;
gdjs._1091_10881Code.GDCoinTextObjects1.length = 0;
gdjs._1091_10881Code.GDCoinTextObjects2.length = 0;
gdjs._1091_10881Code.GDNewSprite2Objects1.length = 0;
gdjs._1091_10881Code.GDNewSprite2Objects2.length = 0;
gdjs._1091_10881Code.GDNewSprite9Objects1.length = 0;
gdjs._1091_10881Code.GDNewSprite9Objects2.length = 0;
gdjs._1091_10881Code.GDBugObjects1.length = 0;
gdjs._1091_10881Code.GDBugObjects2.length = 0;
gdjs._1091_10881Code.GDLeftObjects1.length = 0;
gdjs._1091_10881Code.GDLeftObjects2.length = 0;
gdjs._1091_10881Code.GDRightObjects1.length = 0;
gdjs._1091_10881Code.GDRightObjects2.length = 0;

gdjs._1091_10881Code.eventsList2(runtimeScene);
gdjs._1091_10881Code.GDNewSpriteObjects1.length = 0;
gdjs._1091_10881Code.GDNewSpriteObjects2.length = 0;
gdjs._1091_10881Code.GDMovingBlockObjects1.length = 0;
gdjs._1091_10881Code.GDMovingBlockObjects2.length = 0;
gdjs._1091_10881Code.GDNewSprite4Objects1.length = 0;
gdjs._1091_10881Code.GDNewSprite4Objects2.length = 0;
gdjs._1091_10881Code.GDNewSprite5Objects1.length = 0;
gdjs._1091_10881Code.GDNewSprite5Objects2.length = 0;
gdjs._1091_10881Code.GDNewSprite6Objects1.length = 0;
gdjs._1091_10881Code.GDNewSprite6Objects2.length = 0;
gdjs._1091_10881Code.GDNewSprite7Objects1.length = 0;
gdjs._1091_10881Code.GDNewSprite7Objects2.length = 0;
gdjs._1091_10881Code.GDDoorObjects1.length = 0;
gdjs._1091_10881Code.GDDoorObjects2.length = 0;
gdjs._1091_10881Code.GDPlayerObjects1.length = 0;
gdjs._1091_10881Code.GDPlayerObjects2.length = 0;
gdjs._1091_10881Code.GDCoinObjects1.length = 0;
gdjs._1091_10881Code.GDCoinObjects2.length = 0;
gdjs._1091_10881Code.GDCoinTextObjects1.length = 0;
gdjs._1091_10881Code.GDCoinTextObjects2.length = 0;
gdjs._1091_10881Code.GDNewSprite2Objects1.length = 0;
gdjs._1091_10881Code.GDNewSprite2Objects2.length = 0;
gdjs._1091_10881Code.GDNewSprite9Objects1.length = 0;
gdjs._1091_10881Code.GDNewSprite9Objects2.length = 0;
gdjs._1091_10881Code.GDBugObjects1.length = 0;
gdjs._1091_10881Code.GDBugObjects2.length = 0;
gdjs._1091_10881Code.GDLeftObjects1.length = 0;
gdjs._1091_10881Code.GDLeftObjects2.length = 0;
gdjs._1091_10881Code.GDRightObjects1.length = 0;
gdjs._1091_10881Code.GDRightObjects2.length = 0;


return;

}

gdjs['_1091_10881Code'] = gdjs._1091_10881Code;
