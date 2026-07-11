-- CreateEnum
CREATE TYPE "Subject" AS ENUM ('BE', 'QM');

-- CreateEnum
CREATE TYPE "Group" AS ENUM ('A', 'B', 'C');

-- CreateEnum
CREATE TYPE "TestType" AS ENUM ('PRE', 'POST', 'SYNTHESIS');

-- CreateTable
CREATE TABLE "Participant" (
    "id" TEXT NOT NULL,
    "code" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "email" TEXT,
    "consentAt" TIMESTAMP(3),
    "subject" "Subject",
    "group" "Group",
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Participant_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "PreScreenSurvey" (
    "id" TEXT NOT NULL,
    "participantId" TEXT NOT NULL,
    "aiFrequency" TEXT NOT NULL,
    "aiExamplePrompt" TEXT,
    "beFamiliarity" INTEGER NOT NULL,
    "qmFamiliarity" INTEGER NOT NULL,
    "submittedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "PreScreenSurvey_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "TestResponse" (
    "id" TEXT NOT NULL,
    "participantId" TEXT NOT NULL,
    "type" "TestType" NOT NULL,
    "startedAt" TIMESTAMP(3),
    "submittedAt" TIMESTAMP(3),

    CONSTRAINT "TestResponse_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "McAnswer" (
    "id" TEXT NOT NULL,
    "testResponseId" TEXT NOT NULL,
    "questionNumber" INTEGER NOT NULL,
    "selected" TEXT,
    "correct" TEXT NOT NULL,
    "isCorrect" BOOLEAN,
    "answeredAt" TIMESTAMP(3),

    CONSTRAINT "McAnswer_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ShortAnswer" (
    "id" TEXT NOT NULL,
    "testResponseId" TEXT NOT NULL,
    "questionNumber" INTEGER NOT NULL,
    "text" TEXT,
    "wordCount" INTEGER,
    "wordLimit" INTEGER NOT NULL,
    "maxScore" INTEGER NOT NULL,
    "manualScore" INTEGER,
    "answeredAt" TIMESTAMP(3),

    CONSTRAINT "ShortAnswer_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ChatMessage" (
    "id" TEXT NOT NULL,
    "participantId" TEXT NOT NULL,
    "role" TEXT NOT NULL,
    "content" TEXT NOT NULL,
    "tag" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "ChatMessage_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "GuideView" (
    "id" TEXT NOT NULL,
    "participantId" TEXT NOT NULL,
    "openedAt" TIMESTAMP(3),
    "scrolledToEndAt" TIMESTAMP(3),

    CONSTRAINT "GuideView_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "StudySession" (
    "id" TEXT NOT NULL,
    "participantId" TEXT NOT NULL,
    "startedAt" TIMESTAMP(3),
    "endsAt" TIMESTAMP(3),
    "endedAt" TIMESTAMP(3),

    CONSTRAINT "StudySession_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Participant_code_key" ON "Participant"("code");

-- CreateIndex
CREATE UNIQUE INDEX "PreScreenSurvey_participantId_key" ON "PreScreenSurvey"("participantId");

-- CreateIndex
CREATE UNIQUE INDEX "TestResponse_participantId_type_key" ON "TestResponse"("participantId", "type");

-- CreateIndex
CREATE UNIQUE INDEX "McAnswer_testResponseId_questionNumber_key" ON "McAnswer"("testResponseId", "questionNumber");

-- CreateIndex
CREATE UNIQUE INDEX "ShortAnswer_testResponseId_questionNumber_key" ON "ShortAnswer"("testResponseId", "questionNumber");

-- CreateIndex
CREATE UNIQUE INDEX "GuideView_participantId_key" ON "GuideView"("participantId");

-- CreateIndex
CREATE UNIQUE INDEX "StudySession_participantId_key" ON "StudySession"("participantId");

-- AddForeignKey
ALTER TABLE "PreScreenSurvey" ADD CONSTRAINT "PreScreenSurvey_participantId_fkey" FOREIGN KEY ("participantId") REFERENCES "Participant"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TestResponse" ADD CONSTRAINT "TestResponse_participantId_fkey" FOREIGN KEY ("participantId") REFERENCES "Participant"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "McAnswer" ADD CONSTRAINT "McAnswer_testResponseId_fkey" FOREIGN KEY ("testResponseId") REFERENCES "TestResponse"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ShortAnswer" ADD CONSTRAINT "ShortAnswer_testResponseId_fkey" FOREIGN KEY ("testResponseId") REFERENCES "TestResponse"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ChatMessage" ADD CONSTRAINT "ChatMessage_participantId_fkey" FOREIGN KEY ("participantId") REFERENCES "Participant"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "GuideView" ADD CONSTRAINT "GuideView_participantId_fkey" FOREIGN KEY ("participantId") REFERENCES "Participant"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "StudySession" ADD CONSTRAINT "StudySession_participantId_fkey" FOREIGN KEY ("participantId") REFERENCES "Participant"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
