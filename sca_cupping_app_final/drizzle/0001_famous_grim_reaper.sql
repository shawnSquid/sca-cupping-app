CREATE TABLE `affective_assessments` (
	`id` int AUTO_INCREMENT NOT NULL,
	`sessionId` int NOT NULL,
	`sampleNumber` varchar(50) NOT NULL,
	`fragranceScore` int,
	`aromaScore` int,
	`flavorScore` int,
	`aftertasteScore` int,
	`acidityScore` int,
	`sweetnessScore` int,
	`mouthfeelScore` int,
	`overallScore` int,
	`nonUniformCups` int DEFAULT 0,
	`defectiveCups` int DEFAULT 0,
	`defectTypes` varchar(255),
	`finalScore` varchar(10),
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `affective_assessments_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `cupping_sessions` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`evaluatorName` varchar(255) NOT NULL,
	`date` varchar(10) NOT NULL,
	`purpose` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `cupping_sessions_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `descriptive_assessments` (
	`id` int AUTO_INCREMENT NOT NULL,
	`sessionId` int NOT NULL,
	`sampleNumber` varchar(50) NOT NULL,
	`fragranceIntensity` int,
	`aromaIntensity` int,
	`flavorIntensity` int,
	`aftertasteIntensity` int,
	`acidityIntensity` int,
	`sweetnessIntensity` int,
	`mouthfeelIntensity` int,
	`flavorDescriptors` text,
	`aftertasteDescriptors` text,
	`mainTastes` varchar(255),
	`acidityType` varchar(100),
	`mouthfeelDescriptors` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `descriptive_assessments_id` PRIMARY KEY(`id`)
);
