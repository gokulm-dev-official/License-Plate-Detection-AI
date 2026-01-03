#!/usr/bin/env bash
# exit on error
set -o errexit

# Install Node dependencies
npm install

# Install Python dependencies
pip install -r requirements.txt
