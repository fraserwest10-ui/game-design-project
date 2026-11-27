// Auto-generated code. Do not edit.
namespace myTiles {
    //% fixedInstance jres blockIdentity=images._tile
    export const transparency16 = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const tile1 = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const tile2 = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const tile3 = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const tile4 = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const tile5 = image.ofBuffer(hex``);

    helpers._registerFactory("tilemap", function(name: string) {
        switch(helpers.stringTrim(name)) {
            case "level1":
            case "level1":return tiles.createTilemap(hex`3200080006060606060606060606060606060606060606060606060606060606060606060606060606060606060606060606060606060606060606060606060606060602060606060606060606060606060606060606060606060606060606060606060606060606060606060606060606060606010101060606060606060606060606060606060606060606060606060606060606060606060606060606060606060606060606060606060606060606060606060606060606060606060606060606060606060606060606060606060606060606040101030101010101060606060606060606060606010101010101060606060606060606060604010101060606010101010101050505050501010101010101010106060606060101050505050101010106060606060604010105050501010105050505050505050505050505050505050505010101010101050505050505050505010101010101010105050505050505050505050505050505050505050505050505050505050505050505050505050505050505050505050505050505050505`, img`
..................................................
..................................................
..................................................
..................................................
........222222222............222222...........2222
...222222.....222222222.....22....2222......222...
222...................222222.........22222222.....
..................................................
`, [myTiles.transparency16,myTiles.tile1,sprites.dungeon.chestClosed,myTiles.tile2,myTiles.tile3,myTiles.tile4,myTiles.tile5], TileScale.Sixteen);
        }
        return null;
    })

    helpers._registerFactory("tile", function(name: string) {
        switch(helpers.stringTrim(name)) {
            case "transparency16":return transparency16;
            case "myTile":
            case "tile1":return tile1;
            case "myTile0":
            case "tile2":return tile2;
            case "myTile1":
            case "tile3":return tile3;
            case "myTile2":
            case "tile4":return tile4;
            case "myTile3":
            case "tile5":return tile5;
        }
        return null;
    })

}
// Auto-generated code. Do not edit.
