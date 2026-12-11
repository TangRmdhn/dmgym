import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";

const packagePath = "package.json";
const lockPath = "package-lock.json";
const packageJson = JSON.parse(readFileSync(packagePath, "utf8"));
const upstream = getUpstreamRef();
const commits = getPushedCommits(upstream);
const changedFiles = new Set(getChangedFiles(upstream));

if (getLatestCommitSubject() === "chore: adjust package.json version (bump)") {
  console.log("The latest commit already contains the required version bump.");
  process.exit(0);
}

const desiredVersion = getDesiredVersion(
  packageJson.version,
  commits,
  changedFiles.size,
);

if (desiredVersion === packageJson.version) {
  console.log(
    `Version ${packageJson.version} already includes the required bump.`,
  );
  process.exit(0);
}

packageJson.version = desiredVersion;
writeFileSync(packagePath, `${JSON.stringify(packageJson, null, 2)}\n`);
updatePackageLock(desiredVersion);
execFileSync("git", ["add", packagePath], { stdio: "inherit" });
execFileSync("git", ["add", lockPath], { stdio: "inherit" });
execFileSync(
  "git",
  ["commit", "-m", "chore: adjust package.json version (bump)"],
  { stdio: "inherit" },
);
console.error(
  `Created version bump ${desiredVersion}. Push again to include the bump commit.`,
);
process.exit(1);

function getUpstreamRef() {
  try {
    return execFileSync("git", ["symbolic-ref", "refs/remotes/origin/HEAD"], {
      encoding: "utf8",
    }).trim();
  } catch {
    return "refs/remotes/origin/main";
  }
}

function getLatestCommitSubject() {
  return execFileSync("git", ["log", "-1", "--format=%s"], {
    encoding: "utf8",
  }).trim();
}

function updatePackageLock(version) {
  const packageLock = JSON.parse(readFileSync(lockPath, "utf8"));
  packageLock.version = version;
  packageLock.packages[""].version = version;
  writeFileSync(lockPath, `${JSON.stringify(packageLock, null, 2)}\n`);
}

function getPushedCommits(baseRef) {
  try {
    return execFileSync("git", ["log", `${baseRef}..HEAD`, "--format=%s"], {
      encoding: "utf8",
    })
      .trim()
      .split("\n")
      .filter(Boolean);
  } catch {
    return execFileSync("git", ["log", "--format=%s"], { encoding: "utf8" })
      .trim()
      .split("\n")
      .filter(Boolean);
  }
}

function getChangedFiles(baseRef) {
  try {
    return execFileSync("git", ["diff", "--name-only", `${baseRef}...HEAD`], {
      encoding: "utf8",
    })
      .trim()
      .split("\n")
      .filter(Boolean);
  } catch {
    return execFileSync("git", ["ls-tree", "-r", "--name-only", "HEAD"], {
      encoding: "utf8",
    })
      .trim()
      .split("\n")
      .filter(Boolean);
  }
}

function getDesiredVersion(currentVersion, pushedCommits, changedFileCount) {
  const [major, minor, patch] = currentVersion.split(".").map(Number);
  if (pushedCommits.some((subject) => /^feat(?:\(.+\))?:/.test(subject)))
    return `${major + 1}.0.0`;
  if (changedFileCount >= 5) return `${major}.${minor + 1}.0`;
  return `${major}.${minor}.${patch + 1}`;
}
