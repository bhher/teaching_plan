import fs from 'node:fs';
import path from 'node:path';
import https from 'node:https';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const services = [
  'auth-service','patient-service','doctor-service','appointment-service',
  'medical-record-service','notification-service','api-gateway'
];

const WRAPPER_PROPS = `distributionUrl=https://repo.maven.apache.org/maven2/org/apache/maven/apache-maven/3.9.9/apache-maven-3.9.9-bin.zip
wrapperUrl=https://repo.maven.apache.org/maven2/org/apache/maven/wrapper/maven-wrapper/3.3.2/maven-wrapper-3.3.2.jar
`;

function download(url, dest) {
  return new Promise((resolve, reject) => {
    const doGet = (u) => {
      https.get(u, (res) => {
        if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
          doGet(res.headers.location);
          return;
        }
        if (res.statusCode !== 200) {
          reject(new Error(`HTTP ${res.statusCode} for ${u}`));
          return;
        }
        const file = fs.createWriteStream(dest);
        res.pipe(file);
        file.on('finish', () => file.close(resolve));
      }).on('error', reject);
    };
    doGet(url);
  });
}

// Minimal mvnw.cmd that uses Maven Wrapper jar
const MVNW_CMD = `@ECHO OFF
SETLOCAL
SET MAVEN_PROJECTBASEDIR=%~dp0
SET WRAPPER_JAR=%MAVEN_PROJECTBASEDIR%.mvn\\wrapper\\maven-wrapper.jar
SET WRAPPER_LAUNCHER=org.apache.maven.wrapper.MavenWrapperMain
IF NOT EXIST "%WRAPPER_JAR%" (
  ECHO Missing maven-wrapper.jar
  EXIT /B 1
)
SET JAVA_EXE=java
IF DEFINED JAVA_HOME SET JAVA_EXE=%JAVA_HOME%\\bin\\java.exe
"%JAVA_EXE%" -classpath "%WRAPPER_JAR%" "-Dmaven.multiModuleProjectDirectory=%MAVEN_PROJECTBASEDIR%" %WRAPPER_LAUNCHER% %*
`;

async function main() {
  const jarUrl = 'https://repo.maven.apache.org/maven2/org/apache/maven/wrapper/maven-wrapper/3.3.2/maven-wrapper-3.3.2.jar';
  const tmpJar = path.join(root, 'scripts', 'maven-wrapper.jar');
  if (!fs.existsSync(tmpJar)) {
    console.log('Downloading maven-wrapper.jar ...');
    await download(jarUrl, tmpJar);
  }
  for (const svc of services) {
    const base = path.join(root, svc);
    const wrapDir = path.join(base, '.mvn', 'wrapper');
    fs.mkdirSync(wrapDir, { recursive: true });
    fs.copyFileSync(tmpJar, path.join(wrapDir, 'maven-wrapper.jar'));
    fs.writeFileSync(path.join(wrapDir, 'maven-wrapper.properties'), WRAPPER_PROPS);
    fs.writeFileSync(path.join(base, 'mvnw.cmd'), MVNW_CMD);
    console.log('wrapper ready:', svc);
  }
}

main().catch((e) => { console.error(e); process.exit(1); });
