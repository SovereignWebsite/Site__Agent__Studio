cd /home/user/work/vault/v && timeout 300 sgit pull 2>&1 | tail -1; sgit commit -m "$1" 2>&1 | grep -viE 'token|key' | tail -1
timeout 500 sgit push --token "$SG_SEND_ACCESS_TOKEN" 2>&1 | grep -viE 'token|key' | tail -1; rm -f .sg_vault/local/token
sgit history log 2>&1 | head -2; sgit status 2>&1 | grep -v '^$' | tail -2
