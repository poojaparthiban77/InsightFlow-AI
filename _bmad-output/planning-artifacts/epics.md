---
status: final
stepsCompleted: [1, 2, 3, 4]
inputDocuments:
  - _bmad-output/planning-artifacts/prds/prd-Bmad_agent-2026-11-26/prd.md
---

# Bmad_agent - Epic Breakdown

## Overview

This document provides the complete epic and story breakdown for InsightFlow AI, decomposing the approved Product Requirements Document into implementable stories. No Architecture or UX document was available or included for this run.

## Requirements Inventory

### Functional Requirements

- **FR1:** The system must allow a User to register, sign in, and sign out.
- **FR2:** An authenticated User must be able to create and access a Workspace.
- **FR3:** The system must enforce permissions for Workspace data and actions.
- **FR4:** An authorized User must be able to select and upload a CSV file to a Workspace.
- **FR5:** The system must validate CSV structure and row-level data and report accepted and rejected rows.
- **FR6:** An authorized User must be able to review imported Feedback Records, including original feedback, Source information, and Import details.
- **FR7:** The system must provide a defined MVP behavior for correcting or removing an imported Feedback Record.
- **FR8:** The system must suggest a Category for eligible Feedback Records, including review and uncertainty behavior.
- **FR9:** The system must classify eligible Feedback Records as positive, neutral, negative, or an explicit unavailable/uncertain state.
- **FR10:** The system must group similar Feedback Records into suggested Themes and highlight recurring Pain Points.
- **FR11:** The system must generate concise summaries for selected Feedback Records or Themes and allow User review and editing.
- **FR12:** The system must show analysis status and provide truthful retry or recovery behavior for incomplete or failed analysis.
- **FR13:** An authorized User must be able to confirm, edit, or dismiss a generated Insight.
- **FR14:** An authorized User must be able to create a Feature Opportunity from a confirmed Insight.
- **FR15:** An authorized User must be able to record Reach, Impact, Confidence, and Effort for a Feature Opportunity.
- **FR16:** The system must calculate a deterministic RICE Score from the agreed inputs and rules.
- **FR17:** An authorized User must be able to compare Feature Opportunities and sort them by RICE Score.
- **FR18:** AI prioritization inputs, if provided, must be labeled as suggestions and require User authority over final values.
- **FR19:** If enabled for MVP, an authorized User must be able to add a Feature Opportunity as a Roadmap Item.
- **FR20:** If enabled for MVP, the system must organize Roadmap Items by time period or status and distinguish planned from delivered work.

### NonFunctional Requirements

- **NFR1 — Security:** Protect Workspace data with access checks on relevant reads and writes; prevent unauthorized feedback exposure.
- **NFR2 — Privacy:** Explain feedback processing and retention; define retention, deletion, and external AI-processing controls before production.
- **NFR3 — Performance:** Show progress or meaningful processing states; avoid indefinite loading; establish concrete latency, throughput, concurrency, and file-size targets during technical planning.
- **NFR4 — Reliability:** Handle unsupported files, malformed CSVs, invalid rows, and failed analysis with recoverable, truthful states; prevent unintended duplicates.
- **NFR5 — Usability and accessibility:** Keep AI results reviewable and editable, preserve evidence navigation, and meet the selected accessibility baseline with keyboard-accessible primary flows.
- **NFR6 — Observability and evaluation:** Measure analysis completion, failure, retry, User edits, confirmations, dismissals, and AI quality without unnecessary sensitive-content logging.

### Additional Requirements

- No Architecture document was found or included.
- Technical decisions for authentication, Workspace isolation, asynchronous analysis, AI provider/model, data processing, observability, and deployment remain to be defined during architecture planning.

### UX Design Requirements

- No UX design contract was found or included.
- UX must later define the primary flows, review states, uncertainty language, evidence navigation, loading/error/retry states, accessibility behavior, and responsive web behavior required by the PRD.

### FR Coverage Map

FR1: Epic 1 - User registration, sign-in, and sign-out.
FR2: Epic 1 - Workspace creation and access.
FR3: Epic 1 - Workspace permissions and data isolation.
FR4: Epic 1 - CSV upload.
FR5: Epic 1 - CSV structure and row validation.
FR6: Epic 1 - Feedback Record review and source/import details.
FR7: Epic 1 - Feedback Record correction or removal behavior.
FR8: Epic 2 - AI Category suggestions and reviewability.
FR9: Epic 2 - Sentiment classification and original-feedback inspection.
FR10: Epic 2 - Theme and Pain Point suggestions with supporting records.
FR11: Epic 2 - Insight summary generation and editing.
FR12: Epic 2 - Analysis status, failure, and retry behavior.
FR13: Epic 2 - Insight confirmation, editing, and dismissal.
FR14: Epic 3 - Feature Opportunity creation from confirmed Insights.
FR15: Epic 3 - Reach, Impact, Confidence, and Effort inputs.
FR16: Epic 3 - Deterministic RICE Score calculation.
FR17: Epic 3 - Feature Opportunity comparison and sorting.
FR18: Epic 3 - User authority over AI prioritization suggestions.
FR19: Epic 4 - Conditional Roadmap Item creation.
FR20: Epic 4 - Conditional Roadmap organization and planned/delivered status.

## Epic List

### Epic 1: Bring Feedback into a Trusted Workspace

Users can securely create a Workspace, import CSV feedback, review Feedback Records, and recover from invalid or incorrect data.
**FRs covered:** FR1, FR2, FR3, FR4, FR5, FR6, FR7

### Epic 2: Turn Feedback into Reviewable Insights

Users can analyze Feedback Records with AI-assisted categories, sentiment, Themes, Pain Points, summaries, and transparent review/retry states.
**FRs covered:** FR8, FR9, FR10, FR11, FR12, FR13

### Epic 3: Prioritize Evidence-Based Product Opportunities

Users can convert confirmed Insights into Feature Opportunities, enter RICE inputs, compare scores, and retain decision authority over AI suggestions.
**FRs covered:** FR14, FR15, FR16, FR17, FR18

### Epic 4: Communicate Planned Product Work

Users can place prioritized Feature Opportunities on a basic Roadmap and distinguish planned from delivered work. This epic is conditional for the MVP and must not delay the core workflow.
**FRs covered:** FR19, FR20

<!-- Story design follows in the next workflow step. -->

<!-- Epic and story design follows after requirements confirmation. -->

## Epic 1: Bring Feedback into a Trusted Workspace

Users can securely create a Workspace, import CSV feedback, review Feedback Records, and recover from invalid or incorrect data.

### Story 1.1: Register and Access an Account

As a product team member,
I want to register, sign in, and sign out,
So that I can securely access my InsightFlow AI Workspace.

**Acceptance Criteria:**

**Given** I am not registered
**When** I submit valid registration details
**Then** an account is created and I receive the appropriate authenticated or verification state
**And** invalid or duplicate registration data produces a clear, non-sensitive error.

**Given** I have valid account credentials
**When** I sign in
**Then** I receive an authenticated session and can access my authorized Workspace list.

**Given** I provide invalid credentials
**When** I attempt to sign in
**Then** access is denied with a clear error
**And** the response does not reveal whether a different account exists.

**Given** I am signed in
**When** I sign out
**Then** my active session is invalidated
**And** authenticated screens are inaccessible until I sign in again.

**FR coverage:** FR1
**NFR coverage:** NFR1, NFR2, NFR5

### Story 1.2: Create and Access a Workspace

As an authenticated product team member,
I want to create and access a Workspace,
So that my team’s product feedback remains organized and isolated.

**Acceptance Criteria:**

**Given** I am authenticated
**When** I create a Workspace with valid details
**Then** the Workspace is created
**And** it opens with an empty state that explains how to import feedback.

**Given** I have access to one or more Workspaces
**When** I open the Workspace list
**Then** I can see and select only Workspaces I am authorized to access.

**Given** I am inside a Workspace
**When** I view its data
**Then** I see only data belonging to that Workspace.

**Given** I attempt to access an unauthorized Workspace
**When** the access request is processed
**Then** access is denied
**And** no Workspace data is disclosed.

**FR coverage:** FR2
**NFR coverage:** NFR1, NFR5

### Story 1.3: Enforce Workspace Permissions

As a Workspace owner or authorized member,
I want Workspace permissions enforced for every data action,
So that customer feedback and product decisions are protected.

**Acceptance Criteria:**

**Given** a User has permission to view a Workspace
**When** the User requests Workspace data
**Then** the system returns only data from that Workspace.

**Given** a User lacks permission to view a Workspace
**When** the User requests its Feedback Records, Analysis Results, Insights, Feature Opportunities, or Roadmap Items
**Then** the system denies the request
**And** does not reveal the requested data.

**Given** a User lacks permission to modify a Workspace resource
**When** the User attempts the modification
**Then** the system rejects the action
**And** the existing resource remains unchanged.

**Given** the MVP permission model is configured
**When** a User views Workspace access information
**Then** the product explains the available role or membership behavior in user-facing language.

**FR coverage:** FR3
**NFR coverage:** NFR1, NFR2, NFR6

### Story 1.4: Upload a CSV Feedback File

As an authorized Workspace member,
I want to upload a CSV file,
So that customer feedback can enter my Workspace for analysis.

**Acceptance Criteria:**

**Given** I am authorized to modify a Workspace
**When** I select a supported CSV file
**Then** the upload begins and the interface shows a processing or progress state.

**Given** I select an unsupported file type
**When** I submit the file
**Then** the upload is rejected
**And** the interface explains the supported format.

**Given** the file is being processed
**When** the operation takes time
**Then** the interface does not remain indefinitely loading
**And** it ends in a success, partial-success, or failure state.

**Given** a file has not passed the required validation step
**When** processing is incomplete or invalid
**Then** no unvalidated Feedback Record is added to the Workspace.

**FR coverage:** FR4
**NFR coverage:** NFR3, NFR4, NFR5

### Story 1.5: Validate CSV Structure and Rows

As an authorized Workspace member,
I want CSV structure and rows validated before import,
So that my Workspace contains reliable Feedback Records and I can fix bad data.

**Acceptance Criteria:**

**Given** I upload a CSV file
**When** the system examines its structure
**Then** it identifies missing required columns, unsupported fields, and invalid formats.

**Given** the CSV contains invalid rows
**When** validation completes
**Then** the system reports each invalid row with its row reference and actionable error reason.

**Given** the CSV contains both valid and invalid rows
**When** the import result is presented
**Then** the system clearly reports accepted and rejected row counts
**And** does not silently discard invalid rows.

**Given** the CSV structure is unsupported
**When** validation completes
**Then** the system rejects the import
**And** explains how the file must be corrected.

**Given** validation has completed
**When** I review the result
**Then** I can distinguish a complete success, partial success, and failure state.

**FR coverage:** FR5
**NFR coverage:** NFR3, NFR4, NFR5

### Story 1.6: Review Imported Feedback Records

As an authorized Workspace member,
I want to review imported Feedback Records,
So that I can confirm what data entered the Workspace and prepare it for analysis.

**Acceptance Criteria:**

**Given** valid CSV rows have been imported
**When** I open the Feedback Record list
**Then** the accepted records are displayed with their available feedback content.

**Given** a Feedback Record includes Source information
**When** I inspect the record
**Then** the Source is displayed with the record.

**Given** a Feedback Record was imported
**When** I inspect the record
**Then** its Import details are available, including the relevant import context defined for MVP.

**Given** a Feedback Record has not been analyzed
**When** I view the list
**Then** I can distinguish it from records with completed or failed Analysis Results.

**Given** the list is loading, empty, or fails to load
**When** I open the Feedback Record view
**Then** the interface displays the appropriate loading, empty, or actionable failure state.

**FR coverage:** FR6
**NFR coverage:** NFR3, NFR4, NFR5

### Story 1.7: Correct or Remove an Imported Feedback Record

As an authorized Workspace member,
I want to correct or remove an imported Feedback Record,
So that incorrect feedback does not compromise analysis.

**Acceptance Criteria:**

**Given** I am authorized to modify a Feedback Record
**When** I edit its supported fields and save
**Then** the corrected Feedback Record is displayed
**And** subsequent analysis uses the corrected content.

**Given** I am authorized to remove a Feedback Record
**When** I confirm removal
**Then** the record is no longer included in the active Workspace dataset
**And** subsequent analysis does not use the removed record.

**Given** I attempt to edit or remove a record without permission
**When** the action is submitted
**Then** the action is rejected
**And** the existing record remains unchanged.

**Given** an edit or removal fails
**When** the system reports the failure
**Then** the original Feedback Record remains intact
**And** the interface provides an actionable recovery message.

**FR coverage:** FR7
**NFR coverage:** NFR1, NFR4, NFR5

## Epic 2: Turn Feedback into Reviewable Insights

Users can analyze Feedback Records with AI-assisted categories, sentiment, Themes, Pain Points, summaries, and transparent review/retry states.

### Story 2.1: Run and Monitor Feedback Analysis

As an authorized Workspace member,
I want to start analysis and monitor its status,
So that I know which Feedback Records have usable AI results and what needs attention.

**Acceptance Criteria:**

**Given** my Workspace contains eligible Feedback Records
**When** I start analysis
**Then** the system creates an analysis operation and shows a queued or processing state.

**Given** analysis is in progress
**When** I view the Workspace analysis status
**Then** I can distinguish queued, processing, completed, partially completed, failed, and not-run states as applicable.

**Given** analysis completes successfully
**When** I review the result
**Then** the system reports that analysis completed and identifies the records covered.

**Given** analysis completes partially
**When** I review the result
**Then** the system identifies which records were not analyzed
**And** does not claim that the full dataset was analyzed.

**Given** analysis fails
**When** the failure is shown
**Then** the system provides an actionable recovery option such as retry or inspect records.

**FR coverage:** FR12
**NFR coverage:** NFR3, NFR4, NFR6

### Story 2.2: Review and Confirm Category Suggestions

As a Product Manager,
I want AI-suggested Categories for Feedback Records,
So that I can organize feedback faster while correcting uncertain results.

**Acceptance Criteria:**

**Given** an eligible Feedback Record has been analyzed
**When** I open its analysis result
**Then** the suggested Category and its review state are displayed.

**Given** the system is uncertain about a Category
**When** I view the suggestion
**Then** the result is explicitly marked uncertain
**And** it is not presented as a confirmed fact.

**Given** a Category suggestion is relevant
**When** I accept or confirm it
**Then** the Feedback Record is marked as having a reviewed Category.

**Given** a Category suggestion is incorrect
**When** I edit or replace it
**Then** the corrected Category is saved
**And** the record reflects the User-reviewed value.

**Given** I have not confirmed a Category
**When** I view Workspace analysis results
**Then** the Category is not counted as reviewed.

**FR coverage:** FR8
**NFR coverage:** NFR2, NFR5, NFR6

### Story 2.3: Review Sentiment Classification

As a Product Manager,
I want Feedback Records classified by Sentiment,
So that I can identify positive, neutral, and negative customer signals.

**Acceptance Criteria:**

**Given** an eligible Feedback Record has been analyzed
**When** I view its Sentiment result
**Then** the result is one of positive, neutral, negative, or an explicit unavailable/uncertain state.

**Given** a Sentiment result is displayed
**When** I inspect it
**Then** I can open the original Feedback Record associated with the classification.

**Given** the system cannot classify the Sentiment reliably
**When** the result is shown
**Then** it is marked unavailable or uncertain
**And** is not presented as a definitive classification.

**Given** a labeled evaluation set is available
**When** the team evaluates Sentiment quality
**Then** the result is measured separately from User acceptance and correction behavior.

**FR coverage:** FR9
**NFR coverage:** NFR2, NFR5, NFR6

### Story 2.4: Review Theme and Pain Point Suggestions

As a Product Manager,
I want similar Feedback Records grouped into Themes and recurring Pain Points,
So that I can identify the customer problems that appear repeatedly.

**Acceptance Criteria:**

**Given** analyzed Feedback Records contain similar content
**When** Theme detection completes
**Then** the system displays suggested Themes and associated recurring Pain Points where applicable.

**Given** a Theme is displayed
**When** I inspect it
**Then** I can view the supporting Feedback Records.

**Given** a Theme or Pain Point is weak or irrelevant
**When** I edit or dismiss the suggestion
**Then** the updated or dismissed state is saved
**And** the dismissed suggestion is not presented as a confirmed Insight.

**Given** a Theme has insufficient supporting evidence
**When** I review it
**Then** the system communicates that limitation rather than presenting the Theme as established fact.

**Given** a supporting Feedback Record is unavailable
**When** I open the Theme evidence
**Then** the system explains which evidence cannot be shown and preserves the remaining traceable records.

**FR coverage:** FR10
**NFR coverage:** NFR2, NFR4, NFR5, NFR6

### Story 2.5: Generate and Edit Insight Summaries

As a Product Manager,
I want concise summaries generated from selected Feedback Records or Themes,
So that I can understand and communicate the underlying customer problem efficiently.

**Acceptance Criteria:**

**Given** I select Feedback Records or a Theme with available evidence
**When** I request a summary
**Then** the system generates a concise summary or reports an explicit unavailable/failed state.

**Given** a summary is generated
**When** I inspect it
**Then** it links to the Feedback Records or Theme used as its evidence.

**Given** the generated summary needs correction
**When** I edit and save it
**Then** the edited summary becomes the current Insight summary.

**Given** a summary has been edited
**When** I view it
**Then** I can distinguish generated content from User-edited content.

**Given** summary generation is incomplete or uncertain
**When** the result is displayed
**Then** the interface communicates that state and does not present the summary as fully reliable.

**FR coverage:** FR11
**NFR coverage:** NFR2, NFR4, NFR5, NFR6

### Story 2.6: Confirm, Edit, or Dismiss an Insight

As a Product Manager,
I want to confirm, edit, or dismiss an Insight,
So that only reviewed customer evidence becomes a basis for product decisions.

**Acceptance Criteria:**

**Given** an Insight has been generated from a Theme or selected Feedback Records
**When** I review it
**Then** I can see its review state and supporting evidence.

**Given** the Insight is accurate
**When** I confirm it
**Then** its state becomes confirmed
**And** it remains linked to its supporting Feedback Records or Theme.

**Given** the Insight needs refinement
**When** I edit and save it
**Then** the revised Insight is stored
**And** its supporting evidence remains accessible.

**Given** the Insight is irrelevant or unreliable
**When** I dismiss it
**Then** its state becomes dismissed
**And** it is excluded from the default set of Insights available for Feature Opportunity creation.

**Given** an Insight has not been confirmed
**When** I view available product opportunities
**Then** the Insight cannot be treated as a confirmed basis for creating a Feature Opportunity.

**FR coverage:** FR13
**NFR coverage:** NFR1, NFR5, NFR6

## Epic 3: Prioritize Evidence-Based Product Opportunities

Users can convert confirmed Insights into Feature Opportunities, enter RICE inputs, compare scores, and retain decision authority over AI suggestions.

### Story 3.1: Create a Feature Opportunity from a Confirmed Insight

As a Product Manager,
I want to create a Feature Opportunity from a confirmed Insight,
So that customer evidence can become an actionable product decision.

**Acceptance Criteria:**

**Given** an Insight is confirmed
**When** I choose to create a Feature Opportunity
**Then** a Feature Opportunity is created and linked to the originating Insight.

**Given** an Insight is unconfirmed or dismissed
**When** I attempt to create a Feature Opportunity
**Then** the action is unavailable or rejected
**And** the Insight is not treated as approved evidence.

**Given** I create a Feature Opportunity
**When** I enter its supported name and problem/solution description
**Then** the values are validated and saved.

**Given** a Feature Opportunity exists
**When** I open it
**Then** I can navigate to its originating Insight and supporting Feedback Records.

**FR coverage:** FR14
**NFR coverage:** NFR1, NFR5, NFR6

### Story 3.2: Enter RICE Prioritization Inputs

As a Product Manager,
I want to record Reach, Impact, Confidence, and Effort for a Feature Opportunity,
So that I can evaluate the opportunity using a consistent prioritization framework.

**Acceptance Criteria:**

**Given** a Feature Opportunity exists
**When** I enter valid Reach, Impact, Confidence, and Effort values
**Then** all four values are saved against the Feature Opportunity.

**Given** an input is missing, invalid, or outside the agreed range
**When** I attempt to save the prioritization inputs
**Then** the invalid field is identified
**And** the inputs are not treated as complete.

**Given** I revise any RICE input
**When** I save the revised value
**Then** the updated value is displayed for the Feature Opportunity.

**Given** a Feature Opportunity has incomplete RICE inputs
**When** I view its prioritization state
**Then** the product clearly indicates that the score is incomplete or unavailable.

**FR coverage:** FR15
**NFR coverage:** NFR5, NFR6

### Story 3.3: Calculate the RICE Score

As a Product Manager,
I want a RICE Score calculated from my inputs,
So that I can compare Feature Opportunities using a consistent and transparent rule.

**Acceptance Criteria:**

**Given** a Feature Opportunity has valid Reach, Impact, Confidence, and Effort values
**When** the system calculates its score
**Then** it displays a deterministic RICE Score using the approved formula.

**Given** the same four inputs are supplied more than once
**When** the score is recalculated
**Then** the result is the same each time.

**Given** an input is missing or invalid
**When** the system evaluates the Feature Opportunity
**Then** it does not present a complete score
**And** identifies the missing or invalid input.

**Given** an input is zero and the approved rules permit zero
**When** the score is calculated
**Then** the result follows the agreed zero-value behavior.

**Given** the score is displayed
**When** I inspect the prioritization information
**Then** the formula, scale, or an accessible explanation of the calculation is available.

**FR coverage:** FR16
**NFR coverage:** NFR5, NFR6

### Story 3.4: Compare and Sort Feature Opportunities

As a Product Manager,
I want to compare Feature Opportunities and sort them by RICE Score,
So that I can identify which opportunities deserve attention first.

**Acceptance Criteria:**

**Given** multiple Feature Opportunities exist
**When** I open the comparison view
**Then** I can see each opportunity’s name, RICE inputs, score state, and available evidence link.

**Given** Feature Opportunities have complete scores
**When** I sort by RICE Score
**Then** the opportunities appear in the selected ascending or descending order.

**Given** some Feature Opportunities have incomplete scores
**When** I view or sort the comparison list
**Then** incomplete scores are clearly identified
**And** they are not misleadingly ranked as complete scores.

**Given** I select a Feature Opportunity from the comparison view
**When** I open its details
**Then** I can access its originating Insight and supporting Feedback Records.

**FR coverage:** FR17
**NFR coverage:** NFR5, NFR6

### Story 3.5: Review AI Prioritization Suggestions

As a Product Manager,
I want AI suggestions for RICE inputs clearly separated from my decisions,
So that AI can accelerate prioritization without taking decision authority away from me.

**Acceptance Criteria:**

**Given** AI has a suggestion for a RICE input
**When** I view the Feature Opportunity
**Then** the suggestion is clearly labeled as AI-generated.

**Given** an AI suggestion is displayed
**When** I accept it
**Then** it becomes a User-approved input and is included in the score calculation.

**Given** an AI suggestion is inaccurate
**When** I reject or replace it
**Then** the final input uses my selected value.

**Given** an AI suggestion has not been accepted
**When** the RICE Score is calculated
**Then** the suggestion does not change the final score.

**Given** AI cannot provide a reliable suggestion
**When** I view the Feature Opportunity
**Then** the product shows an unavailable or uncertain state and allows manual entry.

**FR coverage:** FR18
**NFR coverage:** NFR2, NFR5, NFR6

## Epic 4: Communicate Planned Product Work

Users can place prioritized Feature Opportunities on a basic Roadmap and distinguish planned from delivered work. This epic is conditional for the MVP and must not delay the core workflow.

### Story 4.1: Add a Feature Opportunity to the Roadmap

As a Product Manager,
I want to add a prioritized Feature Opportunity to a Roadmap,
So that planned product work is visible to stakeholders.

**Acceptance Criteria:**

**Given** a Feature Opportunity exists
**When** I add it to the Roadmap
**Then** a Roadmap Item is created and linked to that Feature Opportunity.

**Given** a Roadmap Item is created
**When** I open it
**Then** I can navigate to the Feature Opportunity, originating Insight, and supporting Feedback Records.

**Given** I do not have permission to modify the Workspace
**When** I attempt to add a Roadmap Item
**Then** the action is rejected
**And** no Roadmap Item is created.

**Given** the Roadmap capability is disabled for the MVP
**When** I view a Feature Opportunity
**Then** the product does not imply that Roadmap functionality is available.

**FR coverage:** FR19
**NFR coverage:** NFR1, NFR5, NFR6

### Story 4.2: Organize Roadmap Items by Time and Status

As a Product Manager,
I want to organize Roadmap Items by time period or status,
So that stakeholders can distinguish planned work from delivered work.

**Acceptance Criteria:**

**Given** Roadmap Items exist
**When** I open the Roadmap
**Then** the items are organized by the configured time period or status view.

**Given** I have permission to edit a Roadmap Item
**When** I change its time period or status
**Then** the updated value is saved and reflected in the Roadmap.

**Given** a Roadmap Item is planned
**When** I view the Roadmap
**Then** it is clearly distinguished from a delivered Roadmap Item.

**Given** a Roadmap Item is delivered
**When** I view its details
**Then** its delivered status is visible
**And** its linked Feature Opportunity and customer evidence remain accessible.

**Given** I lack permission to edit a Roadmap Item
**When** I attempt to change its time period or status
**Then** the action is rejected and the existing values remain unchanged.

**FR coverage:** FR20
**NFR coverage:** NFR1, NFR5, NFR6
