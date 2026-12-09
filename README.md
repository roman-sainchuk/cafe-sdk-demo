# Cafe SDK demo

A template repository to try SDK releases from Redocly with the Redocly Cafe API.

## Contents

- `cafe.yaml`: the API description of the Redocly Cafe API.
- `sdk`: the folder that Redocly releases the SDK into.
  It has no SDK until the first release.
- `demo`: a small app that calls the Cafe API through the SDK.

## Use the template

1. Select **Use this template** > **Create a new repository**, and create the repository in your own GitHub account.
1. Add `cafe.yaml` to your Redocly project.
1. In Redocly, set up a TypeScript SDK that releases into the `sdk` folder of your repository.

A release replaces everything in its folder.
Do not select the root of the repository, because the first release then deletes the demo app.

## Run the demo app

After Redocly releases the SDK, run the following commands in your clone of the repository:

```bash
git pull
cd demo
npm start
```

The app does not install the SDK from npm.
It imports the SDK from the `sdk` folder of this repository.
The `git pull` command gets the released SDK into your clone.

The `npm start` command first builds the SDK in the `sdk` folder, because Redocly releases source code and not a build.
Then it starts the app, which does the following:

1. It calls three public operations of the Cafe API through the SDK: `listMenuItems`, `getMenuItemPhoto`, and `getAuthorizationServerMetadata`.
   It calls each operation a random number of times, from 1 to 10.
1. It prints the number of calls for each operation.
1. It tells the SDK to send its usage data to Redocly.

The app skips an operation that the SDK does not have.
Keep `listMenuItems` in `cafe.yaml`, because the app requires its result to get a photo.
