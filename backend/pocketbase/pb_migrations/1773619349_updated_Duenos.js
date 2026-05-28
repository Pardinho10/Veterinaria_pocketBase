/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("pbc_1190284765")

  // update collection data
  unmarshal({
    "indexes": [
      "CREATE UNIQUE INDEX `idx_3fEISzddCL` ON `Duenos` (`dni`)"
    ]
  }, collection)

  return app.save(collection)
}, (app) => {
  const collection = app.findCollectionByNameOrId("pbc_1190284765")

  // update collection data
  unmarshal({
    "indexes": []
  }, collection)

  return app.save(collection)
})
