#!/bin/sh
set -eu

mkdir -p reports
exec npm run check -- \
  --test-reporter=spec --test-reporter-destination=stdout \
  --test-reporter=junit --test-reporter-destination=reports/junit.xml
