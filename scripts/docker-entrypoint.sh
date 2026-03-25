#!/bin/sh
set -e

echo "Generating env from runtime variables..."
npm run generateenv

echo "Building Angular app..."
npm run build -- --configuration=production

echo "Copying build files to NGINX's web directory..."
# Clean default NGINX directory and copy the build output
rm -rf /var/www/html/*
cp -r dist/angular-base-template/browser/* /var/www/html/

echo "Starting NGINX..."
nginx -g "daemon off;"
